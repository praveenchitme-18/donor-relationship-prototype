package org.cwsa.platform.field;

import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.cwsa.platform.security.AppUser;
import org.cwsa.platform.security.AppUserRepository;
import org.cwsa.platform.security.Role;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class FieldActivityServiceTest {

    @Mock private FieldActivityRepository activityRepository;
    @Mock private ActivityStatusHistoryRepository historyRepository;
    @Mock private ActivityEvidenceRepository evidenceRepository;
    @Mock private ActivityVerificationRepository verificationRepository;
    @Mock private ProjectRepository projectRepository;
    @Mock private AppUserRepository userRepository;

    private FieldActivityService service;

    @BeforeEach
    void setUp() {
        service = new FieldActivityService(
                activityRepository, historyRepository, evidenceRepository,
                verificationRepository, projectRepository, userRepository);
    }

    @Test
    void preventsSelfApprovalWhenOfficerTriesToVerifyOwnActivity() {
        FieldActivity act = new FieldActivity();
        act.setId("ACT-1");
        act.setProjectId("PROJ-TIGER-01");
        act.setAssignedOfficerId("USR-003");
        act.setStatus(ActivityStatus.SUBMITTED);

        when(activityRepository.findById("ACT-1")).thenReturn(Optional.of(act));

        ApiException ex = assertThrows(ApiException.class, () ->
                service.verifyActivity("ACT-1", VerificationStatus.VERIFIED, true, true, "Looks good", "USR-003"));
        assertEquals(403, ex.getStatus().value());
    }

    @Test
    void rejectsGpsSubmissionWithoutAuthorizationAndStaffNotice() {
        FieldActivity act = new FieldActivity();
        act.setId("ACT-2");
        act.setAssignedOfficerId("USR-004");
        act.setStatus(ActivityStatus.IN_PROGRESS);

        when(activityRepository.findById("ACT-2")).thenReturn(Optional.of(act));

        ApiException ex = assertThrows(ApiException.class, () ->
                service.submitFieldReport("ACT-2", "Completed sweep", Instant.now(),
                        new BigDecimal("29.5400000"), new BigDecimal("78.7900000"),
                        false, true, "USR-004"));
        assertEquals(400, ex.getStatus().value());
    }

    @Test
    void allowsValidLifecycleFromCreationToSupervisorVerification() {
        Project project = new Project();
        project.setId("PROJ-TIGER-01");
        project.setSensitiveLocation(true);

        AppUser officer = new AppUser();
        officer.setId("USR-004");
        officer.setFullName("R. S. Negi");
        officer.setRole(Role.FIELD_OFFICER);

        when(projectRepository.findById("PROJ-TIGER-01")).thenReturn(Optional.of(project));
        when(userRepository.findById("USR-004")).thenReturn(Optional.of(officer));
        when(activityRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(historyRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(verificationRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        FieldActivity created = service.createActivity(
                "PROJ-TIGER-01", "Patrol", "Corridor sweep", "HIGH",
                LocalDate.now(), "Ramganga", null, null, "USR-004", "2 photos", true, "USR-001");
        assertEquals(ActivityStatus.ASSIGNED, created.getStatus());

        when(activityRepository.findById(created.getId())).thenReturn(Optional.of(created));
        service.transitionOfficerStatus(created.getId(), ActivityStatus.ACCEPTED, "Accepted", "USR-004", Role.FIELD_OFFICER);
        service.transitionOfficerStatus(created.getId(), ActivityStatus.IN_PROGRESS, "Started", "USR-004", Role.FIELD_OFFICER);
        service.submitFieldReport(created.getId(), "Sweep done", Instant.now(),
                new BigDecimal("29.5400000"), new BigDecimal("78.7900000"), true, true, "USR-004");
        assertEquals(ActivityStatus.SUBMITTED, created.getStatus());

        service.verifyActivity(created.getId(), VerificationStatus.VERIFIED, true, true, "Verified", "USR-002");
        assertEquals(ActivityStatus.VERIFIED, created.getStatus());
        assertEquals(VerificationStatus.VERIFIED, created.getVerificationStatus());
    }
}
