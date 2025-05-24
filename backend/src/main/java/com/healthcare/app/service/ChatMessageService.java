package com.healthcare.app.service;

import com.healthcare.app.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Service for handling chat message operations
 */
@Service
public class ChatMessageService {

    @Autowired
    private ChatMessageRepository chatMessageRepository;
    
    /**
     * Save a chat message from DTO
     */
    @Transactional
    public com.healthcare.app.entity.ChatMessage save(com.healthcare.app.websocket.model.ChatMessage dto) {
        com.healthcare.app.entity.ChatMessage chatMessage = new com.healthcare.app.entity.ChatMessage();
        chatMessage.setId(dto.getId() != null ? dto.getId() : UUID.randomUUID().toString());
        chatMessage.setSenderId(dto.getSenderId());
        chatMessage.setSenderName(dto.getSenderName());
        chatMessage.setRecipientId(dto.getRecipientId());
        chatMessage.setContent(dto.getContent());
        chatMessage.setAttachmentUrl(dto.getAttachmentUrl());
        chatMessage.setType(dto.getType());
        chatMessage.setTimestamp(dto.getTimestamp());
        chatMessage.setAppointmentId(dto.getAppointmentId());
        chatMessage.setRead(false);
        chatMessage.setCreatedAt(LocalDateTime.now());
        chatMessage.setUpdatedAt(LocalDateTime.now());
        
        return chatMessageRepository.save(chatMessage);
    }
    
    /**
     * Find chat messages between two users
     */
    public List<com.healthcare.app.entity.ChatMessage> findChatMessages(String senderId, String recipientId) {
        return chatMessageRepository.findBySenderIdAndRecipientIdOrderByTimestampAsc(senderId, recipientId);
    }
    
    /**
     * Find chat messages by appointment
     */
    public List<com.healthcare.app.entity.ChatMessage> findChatMessagesByAppointment(String appointmentId) {
        return chatMessageRepository.findByAppointmentIdOrderByTimestampAsc(appointmentId);
    }
    
    /**
     * Mark messages as read
     */
    @Transactional
    public void markMessagesAsRead(String senderId, String recipientId) {
        chatMessageRepository.markMessagesAsRead(senderId, recipientId);
    }
    
    /**
     * Find users with unread messages
     */
    public List<String> findUsersWithUnreadMessages(String userId) {
        return chatMessageRepository.findDistinctSendersWithUnreadMessages(userId);
    }
    
    /**
     * Count unread messages
     */
    public long countUnreadMessages(String recipientId, String senderId) {
        return chatMessageRepository.countUnreadMessagesByRecipientAndSender(recipientId, senderId);
    }
    
    /**
     * Find unread messages
     */
    public List<com.healthcare.app.entity.ChatMessage> findUnreadMessages(String recipientId) {
        return chatMessageRepository.findByRecipientIdAndReadFalse(recipientId);
    }
    
    /**
     * Convert entity to DTO
     */
    public com.healthcare.app.websocket.model.ChatMessage toDto(com.healthcare.app.entity.ChatMessage chatMessage) {
        com.healthcare.app.websocket.model.ChatMessage dto = new com.healthcare.app.websocket.model.ChatMessage();
        dto.setId(chatMessage.getId());
        dto.setSenderId(chatMessage.getSenderId());
        dto.setSenderName(chatMessage.getSenderName());
        dto.setRecipientId(chatMessage.getRecipientId());
        dto.setContent(chatMessage.getContent());
        dto.setAttachmentUrl(chatMessage.getAttachmentUrl());
        dto.setType(chatMessage.getType());
        dto.setTimestamp(chatMessage.getTimestamp());
        dto.setAppointmentId(chatMessage.getAppointmentId());
        dto.setRead(chatMessage.getRead());
        return dto;
    }
    
    /**
     * Convert list of entities to list of DTOs
     */
    public List<com.healthcare.app.websocket.model.ChatMessage> toDtoList(List<com.healthcare.app.entity.ChatMessage> chatMessages) {
        return chatMessages.stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }
}
