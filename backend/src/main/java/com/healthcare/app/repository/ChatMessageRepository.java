package com.healthcare.app.repository;

import com.healthcare.app.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, String> {
    /**
     * Find messages by appointment ID ordered by timestamp
     */
    List<ChatMessage> findByAppointmentIdOrderByTimestampAsc(String appointmentId);
    
    /**
     * Find messages between two users ordered by timestamp
     */
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "(m.senderId = :senderId AND m.recipientId = :recipientId) OR " +
           "(m.senderId = :recipientId AND m.recipientId = :senderId) " +
           "ORDER BY m.timestamp ASC")
    List<ChatMessage> findBySenderIdAndRecipientIdOrderByTimestampAsc(
            @Param("senderId") String senderId, 
            @Param("recipientId") String recipientId);
    
    /**
     * Find unread messages for a recipient
     */
    List<ChatMessage> findByRecipientIdAndReadFalse(String recipientId);
    
    /**
     * Count unread messages between two users
     */
    @Query("SELECT COUNT(m) FROM ChatMessage m WHERE " +
           "m.senderId = :senderId AND m.recipientId = :recipientId AND " +
           "m.read = false")
    long countUnreadMessagesByRecipientAndSender(
            @Param("recipientId") String recipientId, 
            @Param("senderId") String senderId);
    
    @Query("SELECT DISTINCT m.senderId FROM ChatMessage m WHERE m.recipientId = :recipientId AND m.read = false")
    List<String> findDistinctSendersWithUnreadMessages(@Param("recipientId") String recipientId);
    
    @Modifying
    @Query("UPDATE ChatMessage m SET m.read = true WHERE m.senderId = :senderId AND m.recipientId = :recipientId")
    void markMessagesAsRead(@Param("senderId") String senderId, @Param("recipientId") String recipientId);
}
