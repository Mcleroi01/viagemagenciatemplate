-- Seed data for travel agency

-- Insert destinations
INSERT INTO destinations (country_from, country_to, title, slug, price_from, duration_days, highlights, image_url, featured) VALUES
('Angola', 'Portugal', 'Luanda to Lisbon Express', 'luanda-lisbon-express', 850, 7, '["Historic Lisbon tours", "Visa assistance included", "Airport transfers", "City center hotel"]', 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg', true),
('Angola', 'South Africa', 'Cape Town Adventure', 'cape-town-adventure', 650, 5, '["Table Mountain tour", "Wine tasting", "Safari day trip", "Waterfront accommodation"]', 'https://images.pexels.com/photos/259447/pexels-photo-259447.jpeg', true),
('Angola', 'Namibia', 'Windhoek Explorer', 'windhoek-explorer', 450, 4, '["Desert safari", "Cultural tours", "Wildlife viewing", "Local cuisine experience"]', 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg', false),
('Angola', 'Brazil', 'Rio de Janeiro Getaway', 'rio-getaway', 1200, 8, '["Christ the Redeemer", "Copacabana Beach", "Sugarloaf Mountain", "Samba shows"]', 'https://images.pexels.com/photos/351283/pexels-photo-351283.jpeg', true),
('Angola', 'France', 'Paris Romance', 'paris-romance', 1100, 6, '["Eiffel Tower visit", "Louvre Museum", "Seine river cruise", "Montmartre walking tour"]', 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg', false);

-- Insert routes supported
INSERT INTO routes_supported (country_from, country_to, visa_required, required_docs, notes) VALUES
('Angola', 'Portugal', true, '["Valid passport", "Visa application form", "Proof of accommodation", "Return flight ticket", "Bank statement"]', 'Processing time: 10-15 business days'),
('Angola', 'South Africa', true, '["Valid passport", "Visa application form", "Yellow fever certificate", "Proof of funds"]', 'Tourist visa valid for 90 days'),
('Angola', 'Namibia', false, '["Valid passport", "Return flight ticket"]', 'Visa-free for 90 days'),
('Angola', 'Brazil', true, '["Valid passport", "Visa application form", "Proof of accommodation", "Yellow fever certificate"]', 'Tourist visa valid for 90 days'),
('Angola', 'France', true, '["Valid passport", "Schengen visa application", "Travel insurance", "Proof of accommodation", "Bank statement"]', 'Schengen visa allows travel to 26 European countries');

-- Insert testimonials
INSERT INTO testimonials (name, role, comment, rating, avatar_url) VALUES
('Maria Santos', 'Business Executive', 'Excellent service! They handled all my visa paperwork for Portugal and made the process so smooth. Highly recommended!', 5, 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'),
('João Silva', 'Student', 'Amazing experience with their team. Got my student visa for France without any hassle. Professional and reliable!', 5, 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'),
('Ana Costa', 'Tourist', 'Perfect vacation planning! The Cape Town package was exactly what we needed. Great value for money.', 4, 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg'),
('Carlos Mendes', 'Entrepreneur', 'Fast and efficient service. They helped me get my business visa for Brazil in record time. Thank you!', 5, 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg');

-- Insert services
INSERT INTO services (name, slug, short_desc, long_desc, icon) VALUES
('Visa Assistance', 'visa-assistance', 'Complete visa processing support', 'We handle all your visa requirements from application to approval. Our experienced team knows the requirements for each destination and ensures your application is complete and accurate.', 'file-text'),
('Flight Booking', 'flight-booking', 'Best flight deals and booking', 'Find and book the best flight deals to your destination. We work with major airlines to get you competitive prices and convenient schedules.', 'plane'),
('Travel Insurance', 'travel-insurance', 'Comprehensive travel protection', 'Protect your trip with comprehensive travel insurance. Coverage includes medical emergencies, trip cancellation, lost luggage, and more.', 'shield'),
('Document Assistance', 'document-assistance', 'Travel document preparation', 'We help prepare and verify all required travel documents including passports, certificates, and supporting documentation for your trip.', 'clipboard-check');

-- Insert opening hours
INSERT INTO opening_hours (day_of_week, open_time, close_time) VALUES
(1, '08:00', '18:00'), -- Monday
(2, '08:00', '18:00'), -- Tuesday
(3, '08:00', '18:00'), -- Wednesday
(4, '08:00', '18:00'), -- Thursday
(5, '08:00', '18:00'), -- Friday
(6, '09:00', '14:00'); -- Saturday

-- Insert FAQs
INSERT INTO faqs (question, answer, category, order_index) VALUES
('How long does visa processing take?', 'Visa processing times vary by destination. Portugal visas typically take 10-15 business days, while Schengen visas can take up to 15-20 business days. We recommend applying at least 3-4 weeks before your travel date.', 'visa', 1),
('What documents do I need for a tourist visa?', 'Common requirements include a valid passport, completed application form, passport photos, proof of accommodation, return flight tickets, bank statements, and travel insurance. Specific requirements vary by destination.', 'visa', 2),
('Do you offer travel insurance?', 'Yes, we offer comprehensive travel insurance that covers medical emergencies, trip cancellation, lost luggage, and other travel-related incidents. We can help you choose the right coverage for your trip.', 'insurance', 3),
('Can you help with flight bookings?', 'Absolutely! We work with major airlines to find you the best deals and most convenient flight schedules. We can book flights as part of a package or as a standalone service.', 'flights', 4),
('What if my visa application is rejected?', 'While rejections are rare with our assistance, if it happens, we will review the reasons and help you reapply if possible. We also offer guidance on strengthening your application.', 'visa', 5),
('Do you provide 24/7 support?', 'Yes, we offer 24/7 WhatsApp support for urgent travel-related questions and assistance. Our team is always ready to help you during your travel journey.', 'support', 6);