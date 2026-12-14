package org.cwsa.platform.project;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/analytics")
public class AnalyticsController {

    private final JdbcTemplate jdbcTemplate;

    public AnalyticsController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/overview")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> analyticsOverview() {
        List<Map<String, Object>> projectUtilization = jdbcTemplate.queryForList(
                "SELECT * FROM v_project_fund_utilization ORDER BY project_id");
        List<Map<String, Object>> donorSummary = jdbcTemplate.queryForList(
                "SELECT * FROM v_donor_impact_summary ORDER BY total_contribution DESC");
        List<Map<String, Object>> financeTrail = jdbcTemplate.queryForList(
                "SELECT * FROM v_finance_audit_trail ORDER BY created_at DESC");

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("asOfTimestamp", Instant.now().toString());
        result.put("projectFundUtilization", projectUtilization);
        result.put("donorImpactSummary", donorSummary);
        result.put("financeAuditTrail", financeTrail);
        return result;
    }

    @GetMapping("/donations")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> donationAnalytics() {
        List<Map<String, Object>> byMethod = jdbcTemplate.queryForList(
                "SELECT payment_method, COUNT(*) AS donation_count, SUM(amount) AS total_amount "
                        + "FROM donations WHERE payment_status = 'VERIFIED' GROUP BY payment_method ORDER BY total_amount DESC");
        List<Map<String, Object>> byProject = jdbcTemplate.queryForList(
                "SELECT p.id AS project_id, p.name AS project_name, COUNT(d.id) AS donation_count, COALESCE(SUM(d.amount), 0.00) AS total_amount "
                        + "FROM projects p LEFT JOIN donations d ON d.project_id = p.id AND d.payment_status = 'VERIFIED' "
                        + "GROUP BY p.id, p.name ORDER BY total_amount DESC");
        List<Map<String, Object>> recurringBreakdown = jdbcTemplate.queryForList(
                "SELECT is_recurring, COUNT(*) AS donation_count, SUM(amount) AS total_amount "
                        + "FROM donations WHERE payment_status = 'VERIFIED' GROUP BY is_recurring");

        return Map.of(
                "asOfTimestamp", Instant.now().toString(),
                "byPaymentMethod", byMethod,
                "byProject", byProject,
                "recurringVsOneTime", recurringBreakdown
        );
    }
}
