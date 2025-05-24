package com.healthcare.app.websocket.model;

import java.time.LocalDateTime;

/**
 * Model for WebSocket chat messages
 */
public class ChatMessage {
    private String id;
    private String senderId;
    private String senderName;
    private String recipientId;
    private String content;
    private String attachmentUrl;
    private String type; // TEXT, IMAGE, FILE
    private LocalDateTime timestamp = LocalDateTime.now();
    private String appointmentId;
    private Boolean read = false;
    
    public ChatMessage() {
    }
    
    public ChatMessage(String id, String senderId, String senderName, String recipientId, String content,
                      String attachmentUrl, String type, LocalDateTime timestamp, String appointmentId,
                      Boolean read) {
        this.id = id;
        this.senderId = senderId;
        this.senderName = senderName;
        this.recipientId = recipientId;
        this.content = content;
        this.attachmentUrl = attachmentUrl;
        this.type = type;
        this.timestamp = timestamp;
        this.appointmentId = appointmentId;
        this.read = read;
    }
    
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getSenderId() {
        return senderId;
    }
    
    public void setSenderId(String senderId) {
        this.senderId = senderId;
    }
    
    public String getSenderName() {
        return senderName;
    }
    
    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }
    
    public String getRecipientId() {
        return recipientId;
    }
    
    public void setRecipientId(String recipientId) {
        this.recipientId = recipientId;
    }
    
    public String getContent() {
        return content;
    }
    
    public void setContent(String content) {
        this.content = content;
    }
    
    public String getAttachmentUrl() {
        return attachmentUrl;
    }
    
    public void setAttachmentUrl(String attachmentUrl) {
        this.attachmentUrl = attachmentUrl;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public String getAppointmentId() {
        return appointmentId;
    }
    
    public void setAppointmentId(String appointmentId) {
        this.appointmentId = appointmentId;
    }
    
    public Boolean getRead() {
        return read;
    }
    
    public void setRead(Boolean read) {
        this.read = read;
    }
}
