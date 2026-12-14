package org.cwsa.platform;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
class CwsaIntegrationFlowTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        MvcResult result = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn();
        String body = result.getResponse().getContentAsString();
        Matcher m = Pattern.compile("\"token\":\"([^\"]+)\"").matcher(body);
        if (!m.find()) {
            throw new IllegalStateException("JWT token missing from login response: " + body);
        }
        return m.group(1);
    }

    @Test
    void publicTransparencyAndMapMaskSensitiveLocationsAndHideDonorPii() throws Exception {
        mockMvc.perform(get("/api/v1/public/transparency"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.activeProjectsCount").value(5))
                .andExpect(jsonPath("$.totalFundsReceived").value(322000.00))
                .andExpect(content().string(not(containsString("vikram.sharma@example.com"))));

        mockMvc.perform(get("/api/v1/map/overview"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.coordinatePolicy").value("PUBLIC_PRIVACY_PROTECTED"))
                .andExpect(jsonPath("$.activities[0].coordinatePrecision").value("REDACTED_SENSITIVE_WILDLIFE_SITE"));
    }

    @Test
    void enforcesRbacAcrossDonorAuditorAndFinanceEndpoints() throws Exception {
        String donorToken = loginAndGetToken("vikram.sharma@example.com", "cwsa2026");
        String auditorToken = loginAndGetToken("auditor@kulkarni-audit.in", "cwsa2026");

        mockMvc.perform(get("/api/v1/donors")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/v1/donations/TXN-2026-8801/impact-journey")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.project.projectId").value("PROJ-TIGER-01"))
                .andExpect(jsonPath("$.restrictedFund.totalReceived").value(280000.00));

        mockMvc.perform(get("/api/v1/auditor/ledger-readonly")
                        .header("Authorization", "Bearer " + auditorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.readOnlyNotice").exists());

        mockMvc.perform(post("/api/v1/finance/expenses/EXP-2026-02/admin-approval")
                        .header("Authorization", "Bearer " + auditorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"approved\":true,\"comments\":\"Auditor cannot approve\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void digitalTwinSeparatesOutputsFromOutcomes() throws Exception {
        mockMvc.perform(get("/api/v1/projects/PROJ-TIGER-01/digital-twin"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.financials.approvedBudget").value(2500000.00))
                .andExpect(jsonPath("$.milestonesComparison.outputs").isArray())
                .andExpect(jsonPath("$.milestonesComparison.outcomes").isArray())
                .andExpect(jsonPath("$.milestonesComparison.ecologicalDisclaimer").exists());
    }

    @Test
    void fieldActivityLifecycleAndFinanceDualApprovalWorkEndToEnd() throws Exception {
        String adminToken = loginAndGetToken("director@cwsa-wildlife.org", "cwsa2026");
        String supervisorToken = loginAndGetToken("donors@cwsa-wildlife.org", "cwsa2026");
        String officerToken = loginAndGetToken("negi.field@cwsa-wildlife.org", "cwsa2026");
        String financeToken = loginAndGetToken("finance@cwsa-wildlife.org", "cwsa2026");

        MvcResult createdAct = mockMvc.perform(post("/api/v1/activities")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"projectId\":\"PROJ-TIGER-01\",\"title\":\"Solar Waterhole Check\",\"description\":\"Inspect solar pump\",\"priority\":\"HIGH\",\"plannedDate\":\"2026-12-20\",\"plannedLocationName\":\"Bijrani Sector\",\"assignedOfficerId\":\"USR-004\",\"expectedDeliverables\":\"2 photos, log\",\"sensitiveLocation\":true}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ASSIGNED"))
                .andReturn();

        Matcher actMatcher = Pattern.compile("\"id\":\"([^\"]+)\"").matcher(createdAct.getResponse().getContentAsString());
        if (!actMatcher.find()) {
            throw new IllegalStateException("Activity ID missing");
        }
        String activityId = actMatcher.group(1);

        mockMvc.perform(patch("/api/v1/activities/" + activityId + "/status")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"ACCEPTED\",\"comment\":\"Accepted\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"));

        mockMvc.perform(patch("/api/v1/activities/" + activityId + "/status")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"IN_PROGRESS\",\"comment\":\"On route\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/v1/activities/" + activityId + "/evidence")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"evidenceType\":\"PHOTO\",\"title\":\"Solar pump gauge\",\"fileName\":\"pump.jpg\",\"storageUrl\":\"/evidence/pump.jpg\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/v1/activities/" + activityId + "/submit")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"reportSummary\":\"Pump inspected and working\",\"actualLatitude\":29.5500,\"actualLongitude\":78.7900,\"locationCaptureAuthorized\":true,\"locationNoticeAcknowledged\":true}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("SUBMITTED"));

        mockMvc.perform(post("/api/v1/activities/" + activityId + "/verify")
                        .header("Authorization", "Bearer " + supervisorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"decision\":\"VERIFIED\",\"locationMatchVerified\":true,\"deliverablesVerified\":true,\"comments\":\"Verified against deliverables\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("VERIFIED"))
                .andExpect(jsonPath("$.verificationStatus").value("VERIFIED"));

        // Dual approval check on seeded EXP-2026-02
        mockMvc.perform(post("/api/v1/finance/expenses/EXP-2026-02/admin-approval")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"approved\":true,\"comments\":\"Admin OK\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ADMIN_APPROVED"));

        mockMvc.perform(post("/api/v1/finance/expenses/EXP-2026-02/finance-approval")
                        .header("Authorization", "Bearer " + financeToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"approved\":true,\"comments\":\"Finance OK\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("FINANCE_APPROVED"));
    }

    @Test
    void donorDashboardReceiptsNotificationsAndProjectDocsPrivacy() throws Exception {
        String donorToken = loginAndGetToken("vikram.sharma@example.com", "cwsa2026");

        mockMvc.perform(get("/api/v1/donors/me/dashboard")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.donorId").value("DNR-1001"))
                .andExpect(jsonPath("$.supportedProjects").isArray())
                .andExpect(jsonPath("$.notifications").isArray());

        mockMvc.perform(patch("/api/v1/donors/me/notifications/NTF-2026-01/read")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.read").value(true));

        mockMvc.perform(get("/api/v1/donations/TXN-2026-8801/receipt")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.section80GEligible").value(true))
                .andExpect(jsonPath("$.receiptNumber").value("CWSA-80G-2026-99120"));

        // Donor cannot view another donor's receipt
        mockMvc.perform(get("/api/v1/donations/TXN-2026-8745/receipt")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isForbidden());

        // Public sees only non-confidential project documents
        mockMvc.perform(get("/api/v1/projects/PROJ-TIGER-01/documents"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("PDOC-2026-01")))
                .andExpect(content().string(not(containsString("PDOC-2026-02"))));
    }

    @Test
    void analyticsSqlViewsFileStorageAndAdminUsersWork() throws Exception {
        String adminToken = loginAndGetToken("director@cwsa-wildlife.org", "cwsa2026");
        String donorToken = loginAndGetToken("vikram.sharma@example.com", "cwsa2026");

        mockMvc.perform(get("/api/v1/analytics/overview")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.projectFundUtilization").isArray())
                .andExpect(jsonPath("$.donorImpactSummary").isArray())
                .andExpect(jsonPath("$.financeAuditTrail").isArray());

        mockMvc.perform(get("/api/v1/analytics/donations")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.byPaymentMethod").isArray());

        mockMvc.perform(get("/api/v1/finance/reports/summary")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalPaidAmount").exists());

        mockMvc.perform(get("/api/v1/admin/users")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString("passwordHash"))));

        MockMultipartFile photo = new MockMultipartFile("file", "trap.jpg", "image/jpeg", "fake-jpg-bytes".getBytes());
        MvcResult uploaded = mockMvc.perform(multipart("/api/v1/files/upload")
                        .file(photo)
                        .param("category", "evidence")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.category").value("evidence"))
                .andReturn();

        Matcher urlMatcher = Pattern.compile("\"storageUrl\":\"([^\"]+)\"").matcher(uploaded.getResponse().getContentAsString());
        if (!urlMatcher.find()) {
            throw new IllegalStateException("storageUrl missing");
        }
        mockMvc.perform(get(urlMatcher.group(1))
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk());

        // Donor cannot download confidential invoices
        mockMvc.perform(get("/api/v1/files/invoices/anything.pdf")
                        .header("Authorization", "Bearer " + donorToken))
                .andExpect(status().isForbidden());

        // Verify plannedVsActualDistanceMeters is computed on ACT-2026-01
        mockMvc.perform(get("/api/v1/activities/ACT-2026-01")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.activity.plannedVsActualDistanceMeters").isNumber());
    }
}
