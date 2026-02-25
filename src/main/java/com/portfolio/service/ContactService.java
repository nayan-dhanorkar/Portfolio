package com.portfolio.service;

import com.portfolio.model.Contact;
import com.portfolio.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    @Autowired(required = false) // Optional so app doesn't crash if mail config is missing
    private JavaMailSender mailSender;

    public Contact saveContact(Contact contact) {
        Contact saved = contactRepository.save(contact);
        sendEmail(contact);
        return saved;
    }

    private void sendEmail(Contact contact) {
        System.out.println("DEBUG: sendEmail invoked for: " + contact.getEmail());

        if (mailSender == null) {
            System.err.println("CRITICAL ERROR: JavaMailSender is NULL. Code cannot send email.");
            System.err.println(
                    "Possible causes: 1. spring-boot-starter-mail dependency missing. 2. application.properties config invalid.");
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            // FROM must match the authenticated user in application.properties
            message.setFrom(contact.getEmail());
            // TO is where you want to receive the notification
            message.setTo("officialwork20026@gmail.com");
            // REPLY-TO allows you to reply directly to the visitor
            message.setReplyTo(contact.getEmail());

            message.setSubject("New Portfolio Message from " + contact.getName());
            message.setText("You received a new message from your portfolio contact form.\n\n" +
                    "Name: " + contact.getName() + "\n" +
                    "Email: " + contact.getEmail() + "\n\n" +
                    "Message:\n" + contact.getMessage());

            System.out.println("Attempting to send email to officialwork20026@gmail.com...");
            mailSender.send(message);
            System.out.println("Email sent successfully!");
        } catch (Exception e) {
            System.err.println("Failed to send email: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
