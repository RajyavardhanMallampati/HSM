package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.entity.Notification;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.NotificationRepository;
import com.hospitalstaff.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Override
    public List<Notification> getUnreadNotifications() {
        return notificationRepository.findByIsReadFalseOrderByTimestampDesc();
    }

    @Override
    public List<Notification> getAllNotifications() {
        return notificationRepository.findTop50ByOrderByTimestampDesc();
    }

    @Override
    public void markAsRead(Long id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Override
    public void createNotification(String message) {
        Notification notification = new Notification();
        notification.setMessage(message);
        notificationRepository.save(notification);
    }
}
