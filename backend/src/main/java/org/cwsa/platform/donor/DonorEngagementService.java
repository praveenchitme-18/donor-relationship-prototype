package org.cwsa.platform.donor;

import org.cwsa.platform.finance.Donation;
import org.cwsa.platform.finance.DonationRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class DonorEngagementService {

    private final DonationRepository donationRepository;
    private final VolunteerRepository volunteerRepository;
    private final DonorFeedbackRepository feedbackRepository;

    public DonorEngagementService(DonationRepository donationRepository,
                                  VolunteerRepository volunteerRepository,
                                  DonorFeedbackRepository feedbackRepository) {
        this.donationRepository = donationRepository;
        this.volunteerRepository = volunteerRepository;
        this.feedbackRepository = feedbackRepository;
    }

    public int calculateScore(Donor donor) {
        if (donor == null) {
            return 0;
        }
        int score = 0;
        int count = donor.getDonationCount();
        BigDecimal total = donor.getTotalContribution() == null ? BigDecimal.ZERO : donor.getTotalContribution();

        if (count >= 5 || total.compareTo(new BigDecimal("100000")) >= 0) {
            score += 35;
        } else if (count >= 3 || total.compareTo(new BigDecimal("30000")) >= 0) {
            score += 28;
        } else if (count >= 2 || total.compareTo(new BigDecimal("10000")) >= 0) {
            score += 20;
        } else if (count == 1) {
            score += 12;
        }

        List<Donation> donations = donationRepository.findByDonorIdOrderByDonationDateDesc(donor.getId());
        if (donations.stream().anyMatch(Donation::isRecurring)) {
            score = Math.min(35, score + 8);
        }

        if (donor.getLastCommunicationDate() != null) {
            long daysAgo = ChronoUnit.DAYS.between(donor.getLastCommunicationDate(), LocalDate.now());
            if (daysAgo <= 30) score += 20;
            else if (daysAgo <= 90) score += 15;
            else if (daysAgo <= 180) score += 8;
            else if (daysAgo <= 365) score += 4;
        }

        int interests = 0;
        if (donor.isInterestTiger()) interests++;
        if (donor.isInterestElephant()) interests++;
        if (donor.isInterestForest()) interests++;
        if (donor.isInterestResearch()) interests++;
        if (donor.isReceiveProjectUpdates()) interests++;
        score += Math.min(15, interests * 3);

        var volunteer = volunteerRepository.findByEmailIgnoreCase(donor.getEmail());
        if (volunteer.isPresent()) {
            score += "Approved".equalsIgnoreCase(volunteer.get().getStatus()) ? 15 : 10;
        } else if (donor.isInterestVolunteer()) {
            score += 7;
        }

        int feedbackCount = feedbackRepository.findByDonorId(donor.getId()).size();
        if (feedbackCount >= 2) score += 15;
        else if (feedbackCount == 1) score += 10;

        return Math.min(100, Math.max(10, score));
    }

    public String determineTier(int score) {
        if (score >= 80) return "Platinum Guardian";
        if (score >= 60) return "Gold Advocate";
        if (score >= 40) return "Silver Supporter";
        return "Bronze / Needs Re-engagement";
    }
}
