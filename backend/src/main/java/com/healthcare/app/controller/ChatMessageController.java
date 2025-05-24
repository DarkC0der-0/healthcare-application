package com.healthcare.app.controller;

import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.entity.ChatMessage;
import com.healthcare.app.service.ChatMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for handling chat message API endpoints
 */
@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ChatMessageController {

    @Autowired
    private ChatMessageService chatMessageService;

    /**
     * Get chat messages between two users
     */
    @GetMapping("/messages")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<com.healthcare.app.websocket.model.ChatMessage>>> getChatMessages(
            @RequestParam String senderId,
            @RequestParam String recipientId) {
        
        List<ChatMessage> messages = chatMessageService.findChatMessages(senderId, recipientId);
        return ResponseEntity.ok(ApiResponse.success(
                "Chat messages retrieved successfully", 
                chatMessageService.toDtoList(messages)));
    }
    
    /**
     * Get chat messages for a specific appointment
     */
    @GetMapping("/messages/appointment/{appointmentId}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<com.healthcare.app.websocket.model.ChatMessage>>> getChatMessagesByAppointment(
            @PathVariable String appointmentId) {
        
        List<ChatMessage> messages = chatMessageService.findChatMessagesByAppointment(appointmentId);
        return ResponseEntity.ok(ApiResponse.success(
                "Appointment chat messages retrieved successfully", 
                chatMessageService.toDtoList(messages)));
    }
    
    /**
     * Get unread messages for a user
     */
    @GetMapping("/messages/unread")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<com.healthcare.app.websocket.model.ChatMessage>>> getUnreadMessages(
            @RequestParam String recipientId) {
        
        List<ChatMessage> messages = chatMessageService.findUnreadMessages(recipientId);
        return ResponseEntity.ok(ApiResponse.success(
                "Unread messages retrieved successfully", 
                chatMessageService.toDtoList(messages)));
    }
    
    /**
     * Count unread messages between two users
     */
    @GetMapping("/messages/unread/count")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Long>> countUnreadMessages(
            @RequestParam String recipientId,
            @RequestParam String senderId) {
        
        long count = chatMessageService.countUnreadMessages(recipientId, senderId);
        return ResponseEntity.ok(ApiResponse.success(
                "Unread message count retrieved successfully", 
                count));
    }
    
    /**
     * Get users who have sent unread messages to a specific user
     */
    @GetMapping("/users/unread")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<String>>> getUsersWithUnreadMessages(
            @RequestParam String userId) {
        
        List<String> userIds = chatMessageService.findUsersWithUnreadMessages(userId);
        return ResponseEntity.ok(ApiResponse.success(
                "Users with unread messages retrieved successfully", 
                userIds));
    }
    
    /**
     * Mark messages as read
     */
    @PostMapping("/messages/read")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> markMessagesAsRead(
            @RequestParam String senderId,
            @RequestParam String recipientId) {
        
        chatMessageService.markMessagesAsRead(senderId, recipientId);
        return ResponseEntity.ok(ApiResponse.success(
                "Messages marked as read successfully", 
                null));
    }
}
