package org.cwsa.platform.donor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "email_logs")
public class EmailLog {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "recipient_email", nullable = false, length = 200)
    private String recipientEmail;

    @Column(name = "recipient_name", length = 200)
    private String recipientName;

    @Column(nullable = false, length = 255)
    private String subject;

    @Column(name = "template_code", length = 80)
    private String templateCode;

    @Column(name = "sent_at", nullable = false, length = 80)
    private String sentAt;

    @Column(nullable = false, length = 80)
    private String status;

    @Column(name = "open_rate", length = 80)
    private String openRate;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getRecipientEmail() { return recipientEmail; }
    public void setRecipientEmail(String recipientEmail) { this.recipientEmail = recipientEmail; }

    public String getRecipientName() { return recipientName; }
    public void setRecipientName(String recipientName) { this.recipientName = recipientName; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getTemplateCode() { return templateCode; }
    public void setTemplateCode(String templateCode) { this.templateCode = templateCode; }

    public String getSentAt() { return sentAt; }
    public void setSentAt(String sentAt) { this.sentAt = sentAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getOpenRate() { return openRate; }
    public void setOpenRate(String openRate) { this.openRate = openRate; }
}
