package com.hospitalstaff.service;

import com.hospitalstaff.entity.Notification;
import java.util.List;

public interface NotificationService {
    List<Notification> getUnreadNotifications();
    List<Notification> getAllNotifications();
    void markAsRead(Long id);
    void createNotification(String message);
}
