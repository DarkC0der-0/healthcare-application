package com.healthcare.app.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageDto {
    private String id;
    private String senderId;
    private String senderName;
    private String recipientId;
    private String content;
    private String attachmentUrl;
    private String type;
    private LocalDateTime timestamp;
    private String appointmentId;
    private Boolean read;
}
