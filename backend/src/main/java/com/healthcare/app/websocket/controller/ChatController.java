package com.healthcare.app.websocket.controller;

import com.healthcare.app.service.ChatMessageService;
import com.healthcare.app.websocket.model.ChatMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.util.UUID;

/**
 * Controller for handling WebSocket chat messages
 */
@Controller
public class ChatController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private ChatMessageService chatMessageService;

    /**
     * Handle private messages between users
     */
    @MessageMapping("/chat.sendMessage")
    public void sendMessage(@Payload ChatMessage chatMessage) {
        // Generate ID if not provided
        if (chatMessage.getId() == null || chatMessage.getId().isEmpty()) {
            chatMessage.setId(UUID.randomUUID().toString());
        }
        
        // Save the message to the database
        chatMessageService.save(chatMessage);
        
        // Send the message to the recipient
        messagingTemplate.convertAndSendToUser(
                chatMessage.getRecipientId(), "/queue/messages",
                chatMessage);
    }

    /**
     * Handle appointment-specific messages
     */
    @MessageMapping("/chat.sendAppointmentMessage")
    public void sendAppointmentMessage(@Payload ChatMessage chatMessage) {
        // Generate ID if not provided
        if (chatMessage.getId() == null || chatMessage.getId().isEmpty()) {
            chatMessage.setId(UUID.randomUUID().toString());
        }
        
        // Save the message to the database
        chatMessageService.save(chatMessage);
        
        // Send the message to the appointment-specific topic
        messagingTemplate.convertAndSend(
                "/topic/appointment." + chatMessage.getAppointmentId(),
                chatMessage);
    }
    
    /**
     * Handle read receipts
     */
    @MessageMapping("/chat.markRead")
    public void markRead(@Payload ChatMessage chatMessage) {
        // Mark messages as read in the database
        chatMessageService.markMessagesAsRead(chatMessage.getSenderId(), chatMessage.getRecipientId());
        
        // Notify the sender that their messages have been read
        messagingTemplate.convertAndSendToUser(
                chatMessage.getSenderId(), "/queue/read-receipts",
                chatMessage);
    }
}
