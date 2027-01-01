"""Teksterne på engelsk. Samme indhold som da.py. Tilladte løfter og tal er de samme."""
T = {}

T['hjemmesider'] = dict(
    titel='Get a website in Denmark from DKK 9,495 | Wasla',
    besk='Get a website with booking, ordering or a web shop. Up to 5 pages from DKK 9,495 excl. VAT, and it is yours once it is paid for. Call +45 60 48 44 70.',
    navn='Websites', kick='Website', h1=('Get a website', 'that looks like you.'),
    lead='Up to 5 pages with booking, ordering or a web shop, from DKK 9,495 one-off excl. VAT. Your colours, your photos and your prices, so customers can order while you are busy with something else.',
    knapper=[('#kontakt', 'Book a free chat'), ('#priser', 'See the price')], vis='telefon', alt='A pizzeria’s website on a phone',
    ydelse=('Website', 9495, None),
    dele=[
        ('kort', 'What you get', ('A site that works', 'when you are closed.'), None, [
            ('Booking, ordering or web shop', 'The customer picks a day, a product or a table on their phone. You get a message right away.'),
            ('Up to 5 pages and 2 languages', 'For example home, prices, about, photos and contact. If you need more, you get the price first.'),
            ('Built for the phone first', 'People should be able to use it with one hand on the way out the door. So we start with the small screen.'),
            ('Ready for Google', 'Titles, texts and speed are in place from the start. We never promise a certain ranking, because Google decides that.'),
            ('You say when it is right', 'You get a draft within a few days. We adjust it until you say it feels like you.'),
            ('It is yours', 'The site is yours once it is paid for. The domain is in your name. If you stop, you take it all with you, and we help you move it.')]),
        ('del', 'saadan'),
        ('eks', 'Examples', ('Try them', 'on your own phone.'), 'The businesses are made up, but the sites work. Book a time, add something to the basket or order a pizza. The examples are in Danish.', ['frisor', 'pizza', 'mode', 'koreskole']),
        ('del', 'proces'),
        ('pris', 'Price', ('You know the price', 'before we start.'), [
            ('Website', 'from DKK 9,495', 'one-off · up to 5 pages and 2 languages'), ('Website care', 'from DKK 245/month', 'hosting, updates and backup', 'drift'),
            ('All-in-one', 'DKK 3,495/month', 'new site, photo day, Google profile and 3 posts a week', 'priser'), ('Already have a site?', 'free check', 'see how fast it is in 30 seconds', 'tjek')],
         'Prices exclude VAT. The website is a one-off purchase with no lock-in: 50% when we start and 50% on delivery. All-in-one has a 12-month term. <a href="{priser}">See all prices and packages</a>.'),
        ('faq', [
            ('What does a website cost?', 'From DKK 9,495 excl. VAT for up to 5 pages and 2 languages. Website care costs from DKK 245 a month. Our <a href="{guide}">price guide</a> (in Danish) shows what makes a website cheap or expensive.'),
            ('How soon is it ready?', 'About 14 days once we have your texts, photos and approvals.'),
            ('What do we have to do?', 'Find texts, photos and prices, and approve the draft. Getting started takes about half an hour.'),
            ('Can we keep our booking system?', 'Yes. If you already have one, we connect it to the site. The subscription for a paid booking system is not included.'),
            ('Do we own the website?', 'Yes, once it is paid for. The same goes for the domain, profiles and photos. You keep what you have paid for.')]),
        ('ogsaa', ['brancher', 'drift', 'tjek', 'google', 'priser'])])

T['drift'] = dict(
    titel='Website hosting and maintenance in Denmark | Wasla',
    besk='We look after your website from DKK 245 a month excl. VAT: hosting, updates, backup and help when something breaks. WordPress and Shopify too.',
    navn='Website care', over='hjemmesider', kick='Website care', h1=('We look after your website', 'so you don’t have to.'),
    lead='Slow site, spam in the form or no backup? We move, fix and look after the site you already have. Even if somebody else built it.',
    knapper=[('#kontakt', 'Get your site looked at'), ('tjek', 'Take the free check')], vis='liste',
    vis_tekst=('Example of a month', 'Your website', 'January', [('Backup taken', ''), ('Updates installed', ''), ('Spam filter checked', ''), ('New opening hours added', '')]),
    ydelse=('Website hosting and maintenance', 245, 'MON'),
    dele=[
        ('tabel', 'Sound familiar?', ('The problem.', 'What we do about it.'), None, ['The problem', 'What we do'], [
            ['The site is slow', 'We measure it with Google’s own tool and fix what weighs the most.'],
            ['Spam comes in through the form', 'We add a spam filter to the form to limit unwanted messages.'],
            ['Nobody knows if there is a backup', 'We take regular copies, so the site can be restored if something goes wrong.'],
            ['The person who built it doesn’t answer', 'We move the site to us and look after it from there.'],
            ['You have a new name or domain', 'We move the site to the new address and forward the old ones.'],
            ['Prices and opening hours are out of date', 'You write what should change. We change it.']], None),
        ('lister', 'What’s included', ('No surprises', 'on the invoice.'), None, [
            ('Included', ['Hosting, so the site is online', 'Updates', 'Backup', 'Help when something breaks', 'A reply from Ali, usually within one working day']),
            ('Agreed first', ['New pages and new features', 'Larger rebuilds', 'The domain, which you pay for separately', 'Paid plug-ins and booking systems'])],
         'If you need something beyond the monthly care, you get the price before we start.'),
        ('trin', 'How it works', ('From your server', 'to ours.'), None, [
            ('We look at the site', 'You send the address. We measure the speed and see how the site is built.'),
            ('You get a fixed price', 'From DKK 245 a month. If something has to be fixed first, that price is in the offer.'),
            ('We move it and look after it', 'The site is still yours, and you can cancel with 1 month’s notice.')]),
        ('pris', 'Price', ('Fixed price.', 'Every month.'), [
            ('Website care', 'from DKK 245/month', 'no lock-in · 1 month’s notice'), ('New website', 'from DKK 9,495', 'when the old one isn’t worth saving', 'hjemmesider'), ('Speed check', 'DKK 0', '30 seconds, no sign-up', 'tjek')],
         'Prices exclude VAT. The price depends on how the site is built and what it has to do.'),
        ('faq', [
            ('Can you take over a site somebody else built?', 'Yes. We also look after WordPress, Shopify and WooCommerce. We look at the site first, so you know the price before you say yes.'),
            ('What does website maintenance cost?', 'With us from DKK 245 a month excl. VAT. Hosting, updates and backup are included.'),
            ('Do we have to give you our passwords?', 'No. You add Wasla as a user, and you can remove the access at any time.'),
            ('Is there a lock-in period?', 'No. You can cancel with 1 month’s notice to the end of a month.'),
            ('Should we repair the old site or build a new one?', 'We tell you honestly after the first look. If the site is healthy, looking after it is the cheapest option.')]),
        ('ogsaa', ['tjek', 'hjemmesider', 'google', 'priser'])])

T['google'] = dict(
    titel='Google Business Profile help in Denmark | Wasla',
    besk='We set up your Google Business Profile, reply to reviews and keep opening hours and photos up to date. DKK 1,795 a month excl. VAT.',
    navn='Google profile', over='ydelser', kick='Google profile', h1=('Be easier to find', 'on Google.'),
    lead='Opening hours, photos and reviews are often the first thing a customer sees. We set up your business profile and look after it every month.',
    knapper=[('#kontakt', 'Get your profile looked at'), ('kort', 'See the review cards')], vis='liste',
    vis_tekst=('Example of a month', 'Salon Klip on Google', 'April', [('Easter opening hours updated', ''), ('Six reviews answered', ''), ('Two posts published', ''), ('New photos of the salon', ''), ('Report sent', '')]),
    ydelse=('Google Business Profile', 1795, 'MON'),
    fe=('Made-up example', 'Salon Klip', 'Hairdresser in Valby',
        ('Before', [('nej', 'No opening hours'), ('nej', 'One photo, taken by a customer'), ('nej', 'Three reviews without a reply'), ('nej', 'No link to booking')]),
        ('After', [('ja', 'Open Mon–Fri 9–18, holidays updated too'), ('ja', 'Own photos of the salon and the work'), ('ja', 'A reply to every review'), ('ja', 'A booking button')])),
    dele=[
        ('fe', 'Before and after', ('Same salon.', 'A very different impression.'), None),
        ('kort', 'Every month', ('What we', 'take care of.'), None, [
            ('The details are right', 'Name, address, phone, opening hours and holidays. When something changes, we update it.'),
            ('Replies to reviews', 'We reply politely in your name, normally within 48 hours.'),
            ('2 posts a month', 'An offer, some news or a photo from your day, so the profile doesn’t look abandoned.'),
            ('Photos', 'You send them from your phone, or we take them on a photo day.'),
            ('A sign and 2 cards', 'With NFC, QR and your logo, so customers land right on your reviews.'),
            ('A report', 'Calls, visits and position on Google. Short and in plain language.')]),
        ('huske', 'Do it yourself', ('Seven things you can fix', 'today.'), 'It costs nothing and takes less than an hour.', [
            '<b>Search for your own name.</b> Are the phone, address and link right?', '<b>Add your opening hours.</b> Remember public holidays.',
            '<b>Choose the right category.</b> “Hairdresser” is better than “Shop”.', '<b>Upload five photos of your own.</b> The front, the room, the work, the products and you.',
            '<b>Add a link to booking or the menu.</b>', '<b>Reply to the three latest reviews.</b> Short and friendly.',
            '<b>Ask while the customer is happy.</b> Never offer a discount for a review. <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" target="_blank" rel="noopener">It is against Google’s rules</a>.']),
        ('trin', 'How it works', ('You keep the profile.', 'We do the work.'), None, [
            ('You give us access', 'You add Wasla as a manager. You don’t have to give us your password.'),
            ('We set up the profile', 'Google verifies it, often within a few days.'),
            ('We look after it', 'You get a short report every month. If you want to take over, you just remove our access.')]),
        ('pris', 'Price', ('The package is called', 'Visible.'), [
            ('Visible', 'DKK 1,795/month', 'profile, replies to reviews, a sign, 2 cards and a report'), ('All-in-one', 'DKK 3,495/month', 'the same plus a new website, a photo day and 3 posts a week', 'priser')],
         'Prices exclude VAT, and setup costs DKK 0. The packages have a 12-month term and then 1 month’s notice. The cost of ads on Google is not included.'),
        ('faq', [
            ('Can you promise us the top spot?', 'No. Google decides the ranking. We promise the work and a report every month.'),
            ('We have a profile. Can you take it over?', 'Yes. You add us as a manager, and you still own the profile.'),
            ('What do we do about a bad review?', 'Reply calmly and briefly. It helps the next person who reads it. A fake or abusive review can be reported, but Google decides whether to remove it.'),
            ('Can you reply in other languages?', 'Yes, in Danish, English and Arabic.'),
            ('Is it the same as ads?', 'No. A business profile is free at Google. You pay us to look after it.')]),
        ('ogsaa', ['kort', 'some', 'hjemmesider', 'priser'])])

T['some'] = dict(
    titel='Social media for small businesses in Denmark | Wasla',
    besk='We run your Facebook, Instagram and TikTok from DKK 795 a month excl. VAT. No lock-in, and the first post is usually out within 7 days.',
    navn='Social media', over='ydelser', kick='Social media', h1=('We run your social media', 'while you run the business.'),
    lead='Facebook, Instagram and TikTok. We make posts, stories and reels and send you a short report every month. In Danish, English or Arabic.',
    knapper=[('#kontakt', 'Get started'), ('#priser', 'See the packages')], vis='liste',
    vis_tekst=('Example of a week', 'A café on Instagram', 'the Start package', [('Monday: the soup of the week', ''), ('Wednesday: the new barista', ''), ('Friday: a table for the weekend?', ''), ('Three stories along the way', '')]),
    ydelse=('Social media', 795, 'MON'),
    dele=[
        ('kort', 'What we do', ('You don’t have to write', 'a single line.'), None, [
            ('A plan every month', 'Content that fits your season, your offers and the holidays.'), ('Texts and design', 'In your colours and in the way your customers talk.'),
            ('Reels and stories', 'Short videos for the phone, with subtitles.'), ('Replies to customers', 'We answer comments and messages politely in your name. From the Growth package.'),
            ('A report every month', 'Reach, new followers and enquiries on one page.'), ('It is yours', 'Profiles and content are yours once they are paid for, even if you stop.')]),
        ('pris', 'Packages', ('No lock-in.', '1 month’s notice.'), [
            ('Start', 'DKK 795/month', '3 posts and 3 stories a week on Facebook and Instagram'), ('Growth', 'DKK 1,495/month', '5 posts a week, daily stories, 2 reels a week, and we answer comments and messages'),
            ('Full control', 'DKK 2,495/month', 'a post every day, 4 reels a week, ads set up and a filming day every quarter')],
         'Prices exclude VAT, and setup costs DKK 0. You pay the ad budget directly to Meta and TikTok. Growth and Full control include TikTok.'),
        ('lister', 'Good to know', ('How the pictures', 'are made.'), None, [
            ('Included', ['Posts, pictures and reels made with AI from your business', 'The photos and videos you send us', 'Your approval first, if you want it']),
            ('Costs extra', ['Video filmed at your place, from DKK 3,995', 'A photo day, from DKK 4,695', 'The ad budget'])],
         'Full control includes one filming day every quarter.'),
        ('trin', 'How it works', ('From yes', 'to the first post.'), None, [
            ('A short start-up meeting', '20 minutes about customers, offers and style.'), ('You give us access', 'As an administrator. You keep the ownership.'), ('We get going', 'The first post is usually out within 7 days.')]),
        ('faq', [
            ('Do we approve everything first?', 'If you want to. You can approve each post with one tap, or let us run it.'),
            ('Is there a lock-in period?', 'No. You pay month by month and can cancel with 1 month’s notice.'),
            ('Who owns the profiles?', 'You do. We get access as an administrator, but profiles, followers and content are yours.'),
            ('Can you promise a number of followers?', 'No, nobody honestly can. We promise to deliver what we agreed every week and show you the results every month.')]),
        ('ogsaa', ['foto', 'google', 'hjemmesider', 'priser'])])

T['foto'] = dict(
    titel='Photo and video for businesses in Denmark | Wasla',
    besk='Photo day from DKK 4,695, video filmed at your place from DKK 3,995 and AI video from DKK 2,395 excl. VAT. For your website, Google and social media.',
    navn='Photo and video', over='ydelser', kick='Photo and video', h1=('Show your business', 'the way it is.'),
    lead='We come to you with whatever the job needs, from a drone to a phone. You can use the pictures on your website, on Google and on social media.',
    knapper=[('#kontakt', 'Plan a photo day'), ('#priser', 'See the prices')], vis='liste',
    vis_tekst=('Example of a shot list', 'Photo day in a salon', '30 photos', [('The front and the sign', ''), ('Hands at work', ''), ('The team the customer meets', ''), ('Before and after a haircut', ''), ('Details for posts', '')]),
    ydelse=('Photo and video', 2395, None),
    dele=[
        ('tabel', 'Prices', ('Choose small', 'or large.'), 'Prices are per job and exclude VAT.', ['Service', 'Small', 'Large'], [
            ['Photo day at your place', '30 photos · DKK 4,695', '50 photos · DKK 7,995'], ['Video filmed at your place', '1 video · DKK 3,995', '4 videos · DKK 13,995'],
            ['AI video made from your own photos, 15–30 seconds', '1 video · DKK 2,395', '4 videos · DKK 7,995'], ['AI images', '10 images · DKK 1,795', '30 images · DKK 3,995']],
         'The photo day is included in All-in-one, Growth and Complete. Video is included from Growth. <a href="{priser}">See the packages</a>.', 'priser'),
        ('kort', 'What we can make', ('From the air, the camera', 'or your own eyes.'), None, [
            ('Drone', 'Your building, site or area seen from above. We follow the drone rules.'), ('Smart glasses', 'Filmed through your own eyes while you work. A hairdresser, a chef or a fitter, for example.'),
            ('Camera and interview', 'You and your team telling the story yourselves.'), ('Reels and TikTok', 'Short videos made for the phone.'),
            ('Products and food', 'Photos for your website, menu and web shop.'), ('AI video and AI images', 'When there is no need for us to come out. Labelled as AI when the law requires it.')]),
        ('huske', 'Before we come', ('How to get the most', 'out of the day.'), None, [
            '<b>Choose a time with daylight,</b> ideally when it is quiet.', '<b>Tidy the spot customers see first.</b> The counter, the window and the entrance.',
            '<b>Ask the people who will be in the pictures.</b> Everyone who can be recognised says yes first.', '<b>Find three things you are proud of.</b> A piece of work, a product or a person.',
            '<b>Save something for posts.</b> Small details go a long way on social media.', '<b>Think vertical.</b> Videos for phones are filmed upright.']),
        ('trin', 'How it works', ('A plan, a visit', 'and finished files.'), None, [
            ('We agree on the list', 'What are the pictures for, and who will be in them?'), ('We come by', 'With a camera, a drone or a phone, depending on the job.'), ('You get the files', 'Photos and video are yours once they are paid for.')]),
        ('faq', [
            ('What is an AI video?', 'A short film made from your own photos. We don’t have to come out and film, so it costs less.'), ('Can you fly a drone at our place?', 'It depends on where you are. We check the rules first and tell you if it can’t be done.'),
            ('Do you cover the whole country?', 'Yes. For photos and video we come to you.'), ('Who owns the pictures?', 'You do, once they are paid for.'),
            ('Can you post them too?', 'Yes. With a <a href="{some}">social media</a> package we make posts, stories and reels every week.')]),
        ('ogsaa', ['some', 'google', 'hjemmesider', 'priser'])])

T['telefon'] = dict(
    titel='AI phone answering for small businesses | Wasla',
    besk='The AI phone answers when you are busy or closed and sends you a message. Books in supported systems. DKK 1,795 a month with 200 minutes, excl. VAT.',
    navn='AI phone', over='ydelser', kick='AI phone', h1=('Your phone gets answered', 'even when you are busy.'),
    lead='When you are with a customer, our AI phone answers. It knows your prices and opening hours, can book appointments in booking systems we support, and always says it is an AI. You get a message right away.',
    knapper=[('#kontakt', 'See if it fits you'), ('#priser', 'See the price')], vis='samtale',
    samtale=('Made-up example', [
        ('a', 'The AI phone', 'Hi, you have called Salon Klip. I am the salon’s AI assistant. How can I help?'), ('k', 'The customer', 'What does a men’s haircut cost, and do you have time on Thursday?'),
        ('a', 'The AI phone', 'It is 325 kroner including a wash. On Thursday, 14:30 and 16:00 are free.'), ('k', 'The customer', '16:00 is fine. My name is Jonas.'), ('a', 'The AI phone', 'Thank you, Jonas. You are booked for Thursday at 16:00.')],
        ('Message to the salon', 'New booking: Jonas, Thursday 16:00, men’s haircut')),
    ydelse=('AI phone', 1795, 'MON'),
    dele=[
        ('kort', 'What it can do', ('A colleague who always', 'gets to the phone.'), None, [
            ('Answers right away', 'You decide if it should answer always, only when you are busy or only when you are closed.'), ('Books appointments', 'Once it is connected to a booking system we support, it sees what is free and puts the customer in the calendar.'),
            ('Calls back', 'It can call back the people who rang while you were busy. It does not call anyone else.'), ('Puts calls through', 'If it is urgent, it passes the call or the message on to you.'),
            ('Speaks three languages', 'Danish, English and Arabic.'), ('Writes a summary', 'After every call you can see who called, what they wanted and what was agreed.')]),
        ('lister', 'Honestly', ('What it is good at.', 'What you should take.'), None, [
            ('Leave to the AI phone', ['Questions about prices and services', 'Opening hours and where you are', 'New appointments in the calendar', 'Messages when you are closed']),
            ('Take yourself', ['Complaints and difficult conversations', 'Advice that takes judgement', 'Special deals and discounts', 'Every time a customer asks for a person'])],
         'An AI can make mistakes. That is why you get a message about every call, so you can follow up.'),
        ('trin', 'Getting started', ('You keep', 'your number.'), None, [
            ('We teach it your business', 'Prices, services, opening hours and the questions you get most.'), ('We connect it', 'To the number you have today. You decide when it answers.'), ('It answers customers', 'It answers, books or takes a message.'), ('You are told', 'A short summary after every call.')]),
        ('pris', 'Price', ('No lock-in.', '1 month’s notice.'), [
            ('AI phone', 'DKK 1,795/month', 'with 200 minutes · then DKK 3 per minute'), ('AI chat', 'DKK 1,195/month', 'up to 1,000 conversations a month', 'chat'), ('Both', 'DKK 2,395/month', 'phone and chat together'), ('Setup', 'DKK 3,495', 'one-off')],
         'Prices exclude VAT. The AI phone and AI chat are included in Growth and Complete. <a href="{priser}">See the packages</a>.'),
        ('faq', [
            ('Can we keep our phone number?', 'Yes. We connect it to the number you have, and you decide when it answers.'), ('Does the customer know it is an AI?', 'Yes. It always says so itself.'),
            ('How is it different from a normal answering service?', 'With an answering service, a person picks up. The AI phone answers by itself from your information, also in the evening and at weekends.'),
            ('What does it do when it can’t answer?', 'It takes a message or puts the call through. It only answers from the information you have given it.'), ('What about personal data?', 'We make a data processing agreement with you, because calls can contain names and numbers.')]),
        ('ogsaa', ['chat', 'google', 'hjemmesider', 'priser'])])

T['chat'] = dict(
    titel='AI chat for website, Messenger and WhatsApp | Wasla',
    besk='An AI assistant that answers your customers on your website, Messenger, Instagram and WhatsApp, in the evening too. DKK 1,195 a month excl. VAT.',
    navn='AI chat', over='ydelser', kick='AI chat', h1=('Answers for customers', 'even at 11 pm.'),
    lead='The AI chat knows your prices, services and opening hours. It answers on your website, Messenger, Instagram and WhatsApp and always says it is an AI.',
    knapper=[('#kontakt', 'See if it fits you'), ('#priser', 'See the price')], vis='samtale',
    samtale=('Made-up example', [
        ('k', 'The customer, 22:47', 'Are you open on Sunday?'), ('a', 'The AI assistant', 'Hi! I am Sahten’s AI assistant. We are open on Sunday from 17 to 21. Would you like a table?'),
        ('k', 'The customer', 'Yes please, four people at 18'), ('a', 'The AI assistant', 'There is a table for four at 18:00. What name should I write?')],
        ('Message to the restaurant', 'New table: Sunday 18:00, 4 people')),
    ydelse=('AI chat', 1195, 'MON'),
    dele=[
        ('kort', 'What it can do', ('It answers', 'where customers write.'), None, [
            ('Four places', 'Your website, Messenger, Instagram and WhatsApp.'), ('Only your information', 'It answers from the prices, times and rules you have given it.'), ('Books appointments', 'Once it is connected to a booking system we support, it sees what is free and books the customer in.'),
            ('Calls for you', 'If it is urgent, or the customer asks for a person, you get the message.'), ('Speaks three languages', 'Danish, English and Arabic.'), ('Writes a summary', 'You can see who wrote, what they wanted and what was agreed.')]),
        ('huske', 'Get ready', ('What we need', 'from you.'), 'If you have it at hand, it goes faster.', [
            '<b>The price list</b> as it is today.', '<b>Opening hours,</b> also on public holidays.', '<b>The ten questions</b> you get most.', '<b>What it must not answer.</b> Discounts and complaints, for example.',
            '<b>Who should be told</b> when it is urgent.', '<b>Access as a user</b> to your site and profiles. Not your password.']),
        ('trin', 'Getting started', ('First it gets', 'to know you.'), None, [
            ('We teach it your business', 'Prices, services, opening hours and the questions you get most.'), ('We connect it', 'To the website and the profiles you choose. You decide when it answers.'), ('It answers customers', 'It answers, books or takes a message.'),
            ('You keep an eye on it', 'A summary after every conversation. We adjust the answers when something should be different.')]),
        ('pris', 'Price', ('No lock-in.', '1 month’s notice.'), [
            ('AI chat', 'DKK 1,195/month', 'up to 1,000 conversations a month'), ('AI phone', 'DKK 1,795/month', 'with 200 minutes', 'telefon'), ('Both', 'DKK 2,395/month', 'chat and phone together'), ('Setup', 'DKK 3,495', 'one-off')],
         'Prices exclude VAT. The AI chat and AI phone are included in Growth and Complete. <a href="{priser}">See the packages</a>.'),
        ('faq', [
            ('Is it the same chat as here on wasla.dk?', 'No. The chat on this site is simpler and has fixed answers. Your AI chat is set up with your own information.'), ('Can it make mistakes?', 'Yes, any AI can. That is why you get a message about the conversations, so you can follow up.'),
            ('Does the customer know it is an AI?', 'Yes. It always says so itself.'), ('What happens when somebody writes at night?', 'It answers right away. If it is something you should take yourselves, the message is waiting in the morning.'),
            ('What about personal data?', 'We make a data processing agreement with you, because conversations can contain names and numbers.')]),
        ('ogsaa', ['telefon', 'some', 'hjemmesider', 'priser'])])

T['bog'] = dict(
    titel='Bookkeeping in Denmark, in English or Arabic | Wasla',
    besk='Send receipts on WhatsApp. We do the books, match them with the bank and get the VAT ready for you to approve. From DKK 2,395 a month excl. VAT.',
    navn='Bookkeeping', over='ydelser', kick='Bookkeeping', h1=('Send the receipt on WhatsApp.', 'We do the books.'),
    lead='No folders of receipts and no evenings with spreadsheets. We work in your e-conomic, Dinero or another digital bookkeeping system, and Ali checks every entry himself.',
    knapper=[('#kontakt', 'Get help with the books'), ('#priser', 'See the price')], vis='bilag',
    bilag=('Made-up example', 'Receipt from the phone', 'Office supplies', 'DKK 248.00', [('Account', 'Office supplies'), ('VAT', 'DKK 49.60'), ('Found in the bank', 'Yes'), ('Checked by', 'Ali')]),
    ydelse=('Bookkeeping', 2395, 'MON'),
    dele=[
        ('trin', 'How it works', ('Four steps', 'every month.'), None, [
            ('You send', 'A photo on WhatsApp, or forward the invoice to your receipts email.'), ('We do the books', 'AI reads the receipt and suggests the entry. Ali checks every entry and matches it with the bank.'),
            ('You approve', 'The VAT is ready. You approve and file it yourselves.'), ('You get an overview', 'A short summary of income, expenses and VAT.')]),
        ('lister', 'Who does what', ('Clear about', 'responsibility.'), None, [
            ('We', ['Enter receipts and bank transactions', 'Match with the bank', 'Tell you when a receipt is missing', 'Get the VAT ready', 'Remind you of the VAT deadline']),
            ('You', ['Send the receipts', 'Approve and file the VAT', 'Are responsible for the accounts, as the law says']), ('Your auditor', ['Does the annual accounts', 'Answers the difficult tax questions'])],
         'We are not auditors. If you need an auditor or a lawyer, we tell you.'),
        ('kort', 'What you avoid', ('Less paper.', 'Fewer reminders.'), None, [
            ('The bank is connected', 'We only have read access and can never move your money. You can switch the connection off at any time.'), ('A message when something is missing', 'You get a short message right away and not a pile at the end of the year.'),
            ('Payroll', 'We run the payroll and send the payslips. From DKK 445 a month.'), ('Letters from the authorities', 'Take a photo of the letter. We explain what it says and what you should do.'),
            ('In your language', 'Danish, English or Arabic, so you understand what is going on.'), ('Ready for the auditor', 'Your auditor gets tidy accounts when the year ends.')]),
        ('pris', 'Price', ('Fixed price', 'every month.'), [
            ('Bookkeeping', 'from DKK 2,395/month', 'receipts, bank and VAT'), ('Payroll', 'from DKK 445/month', 'if you have employees'), ('Setup', 'DKK 5,795', 'one-off · we set up the system and connect the bank'), ('The Complete package', 'DKK 11,995/month', 'bookkeeping is included here', 'priser')],
         'Prices exclude VAT. 12-month term and then 1 month’s notice.'),
        ('faq', [
            ('Are you auditors?', 'No. We do the books and get the VAT ready. Your auditor does the annual accounts.'), ('Can you see or use the money in our account?', 'We can see the transactions through your bookkeeping system, but we cannot transfer money.'),
            ('Do you use AI?', 'Yes, to read receipts and suggest entries. Ali checks every entry himself before it is booked.'), ('Who is responsible for the VAT?', 'The business is. That is why you always approve the VAT before it is filed.'),
            ('Why do you ask who we are?', 'We do bookkeeping for other businesses, so the Danish Anti-Money Laundering Act applies to us. That is why we need to see ID and know who owns the company before we start.'),
            ('We are new in Denmark. Can you help?', 'Yes. We explain the rules in Danish, English or Arabic and remind you of the deadlines.')]),
        ('ogsaa', ['priser', 'telefon', 'hjemmesider', 'om'])])

T['kort'] = dict(
    titel='Google review cards with NFC and QR | Wasla',
    besk='Customers hold their phone to the card and land on your Google reviews. A sign and 2 cards are included in every monthly package. Make a QR sign for free.',
    navn='Review cards', over='ydelser', kick='Review cards', h1=('More reviews.', 'Without asking twice.'),
    lead='A sign at the till and cards on the tables. Customers hold their phone to it and land right on your Google review. It works with a QR code too, and without an app.',
    knapper=[('#kontakt', 'Get cards with your logo'), ('/qr-menu/?l=en#skilt', 'Make a QR sign for free')], vis='stander',
    stander=('Example. The code opens this page', 'How was it?', 'Hold your phone here or scan the code'),
    ydelse=('Google review cards', 1795, 'MON'),
    dele=[
        ('trin', 'How it works', ('Three seconds', 'from thanks to review.'), None, [
            ('The customer is happy', 'She is at the till or waiting for the bill.'), ('Phone to the card', 'Or the camera on the QR code. She doesn’t have to download an app.'), ('The review is open', 'She writes it right away. We reply for you.')]),
        ('kort', 'What you get', ('Included in every', 'monthly package.'), None, [
            ('A sign and 2 cards', 'With NFC, a QR code and your own logo.'), ('We reply to the reviews', 'Politely and in your name, normally within 48 hours.'), ('We look after the profile', 'Opening hours, photos and 2 posts a month on <a href="{google}">your Google profile</a>.')]),
        ('lister', 'Ask the right way', ('How to ask', 'for a review.'), None, [
            ('Do this', ['Ask while the customer is happy', 'Say it only takes a moment', 'Put the sign where customers are waiting anyway', 'Reply to everyone, also the short and the angry ones']),
            ('Don’t do this', ['Offer a discount or a gift for a review', 'Ask only the customers you know are happy', 'Write reviews about yourself', 'Argue in the reply'])],
         'The first two are not just bad style. They are <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" target="_blank" rel="noopener">against Google’s rules</a>, and Google can remove the reviews.'),
        ('pris', 'Price', ('The cards come with', 'the package.'), [
            ('Visible', 'DKK 1,795/month', 'Google profile, replies to reviews, a sign and 2 cards'), ('All-in-one', 'DKK 3,495/month', 'the same plus a new website, a photo day and 3 posts a week', 'priser'), ('Make it yourself', 'DKK 0', 'print your own QR sign', 'qr')],
         'Prices exclude VAT. The monthly packages have a 12-month term and then 1 month’s notice.'),
        ('faq', [
            ('Does the customer need an app?', 'No. The page opens in the phone’s own browser.'), ('Does it work on every phone?', 'Most newer phones can read NFC. On the rest, the QR code works with the camera.'),
            ('Can we buy a card without a package?', 'The cards belong to the monthly packages. If you just want a sign with a QR code, you can make it for free and print it yourself.'), ('Can you remove a bad review?', 'No. Fake and abusive reviews can be reported, but Google decides.')]),
        ('ogsaa', ['google', 'qr', 'some', 'priser'])])

T['ydelser'] = dict(
    titel='Services for small businesses in Denmark | Wasla',
    besk='Everything Wasla can do for small businesses: website, Google profile, social media, photos, AI phone, bookkeeping and QR menu. With the price of each service.',
    navn='Services', kick='Services', h1=('Everything that brings', 'customers through the door.'),
    lead='Choose one thing, or let us handle it all. Every service has its own page with the price, what is included and answers to the questions we get most.',
    knapper=[('#kontakt', 'Book a free chat'), ('priser', 'See prices and packages')], vis=None,
    dele=[
        ('hub', [
            ('Website', [('hjemmesider', 'Website', 'Up to 5 pages with booking, ordering or a web shop.'), ('drift', 'Website care', 'We move, fix and look after the site you already have.'), ('tjek', 'Free check', 'See how fast your site is on a phone.')]),
            ('More customers', [('google', 'Google profile', 'Opening hours, photos and replies to reviews.'), ('some', 'Social media', 'Regular posts on Facebook, Instagram and TikTok.'), ('foto', 'Photo and video', 'A photo day, reels and short films.'), ('kort', 'Review cards', 'NFC and QR cards at the till.')]),
            ('Less work', [('telefon', 'AI phone', 'Answers the phone when you are busy or closed.'), ('chat', 'AI chat', 'Answers on your website, Messenger, Instagram and WhatsApp.'), ('bog', 'Bookkeeping', 'Send receipts on WhatsApp. The VAT is ready to approve.')]),
            ('At your place', [('qr', 'QR menu', 'The menu in three languages, right on the guest’s phone.'), ('3d', 'Homes in 3D', 'Buyers walk around the home on their phone, without an app.'), ('merch', 'Print and merch', 'Business cards, signs and clothes with your logo. We find the right producer first.')])]),
        ('note', 'Terms', 'Prices exclude VAT. One-off purchases have no lock-in. Website care, the QR menu, social media, the AI phone and the AI chat can be cancelled with 1 month’s notice. Other monthly services and the monthly packages have a 12-month term.')])

T['brancher'] = dict(
    titel='Websites for 32 industries, with examples | Wasla',
    besk='Hairdresser, restaurant, shop, estate agent, driving school and 27 other industries. See what the website should do for you, and try an example on your phone.',
    navn='Industries', kick='Industries', h1=('What should the website do', 'in your industry?'),
    lead='A hairdresser needs a full calendar. A pizzeria needs orders. Find your industry and try a site made for it.',
    knapper=[('#kontakt', 'Book a free chat'), ('eksempler', 'See all 33 examples')], vis=None,
    dele=[
        ('store', [
            ('frisoer', 'frisor', 'Hairdressers and salons', 'Customers see free times and book themselves, in the evening too.', 'Try the salon'), ('restaurant', 'restaurant', 'Restaurants and cafés', 'Menu, table booking and ordering on your own site.', 'Try the restaurant'),
            ('butik', 'mode', 'Shops and web shops', 'Products, prices, delivery and payment set up for you.', 'Try the shop'), ('maegler', 'husmodel', 'Estate agents', 'Buyers walk around the home before they see it.', 'Try the agency'),
            ('koereskole', 'koreskole', 'Driving schools and courses', 'Start dates, prices and booking. Made by a driving instructor.', 'Try the school')]),
        ('alle', 'All industries', ('Find yours', 'and try it.'), 'The businesses are made up, but the sites work. Tap an industry and see how customers book, order or buy. The examples are in Danish.'),
        ('faq', [
            ('Our industry isn’t here. Can you still help?', 'Yes. The examples show what is possible. We build the site around your customers.'), ('Can we get a site like one of the examples?', 'Yes. We adapt it with your name, photos, colours and prices.'),
            ('What does it cost?', 'A website costs from DKK 9,495 excl. VAT with up to 5 pages. <a href="{priser}">See all prices</a>.')])])

T['eksempler'] = dict(
    titel='33 website examples for small businesses | Wasla',
    besk='Try 33 websites for restaurants, hairdressers, shops, driving schools and more. Each has its own style and booking, ordering or a web shop.',
    navn='Examples', kick='Examples', h1=('33 websites.', 'No two look alike.'),
    lead='Each one has its own style and a feature that fits the industry: ordering, booking or a web shop. Tap and try them. The examples are in Danish, and yours can be in the languages you need.',
    knapper=[('#kontakt', 'Get a site like these'), ('priser', 'See prices')], vis=None,
    dele=[('galleri',), ('note', 'About the examples', 'The businesses are made up, and the photos are from Pexels. A website like these costs from DKK 9,495 excl. VAT and is ready in about 14 days once we have your texts, photos and approvals.')])

T['priser'] = dict(
    titel='Prices and packages for small businesses | Wasla',
    besk='All of Wasla’s prices on one page: website from DKK 9,495, website care from 245/month, social media from 795/month and packages from 1,795/month. Excl. VAT.',
    navn='Prices', del_top='priser',
    dele=[
        ('pakker', 'Compare', ('See the difference', 'between the packages.'), None),
        ('tabel', 'One by one', ('You can also buy', 'each thing separately.'), 'Prices exclude VAT. Tap a service to read what is included.', ['Service', 'Price', 'Good to know'], [
            ['{hjemmesider|Website}', 'from DKK 9,495 one-off', 'Up to 5 pages and 2 languages'], ['{drift|Website care}', 'from DKK 245/month', '1 month’s notice'], ['{qr|QR menu}', 'DKK 1,995 + 95/month', 'Up to 100 dishes in 3 languages'],
            ['{some|Social media}', 'DKK 795, 1,495 or 2,495/month', '3 or 5 posts a week or one every day'], ['{google|Google profile}', 'DKK 1,795/month', 'The Visible package, 12-month term'],
            ['{telefon|AI phone}', 'DKK 1,795/month', '200 minutes, then DKK 3 per minute · setup DKK 3,495 one-off'], ['{chat|AI chat}', 'DKK 1,195/month', 'Up to 1,000 conversations a month · setup DKK 3,495 one-off'], ['AI phone and AI chat together', 'DKK 2,395/month', 'Setup DKK 3,495 one-off'],
            ['{bog|Bookkeeping}', 'from DKK 2,395/month', 'Setup DKK 5,795 one-off · 12-month term · payroll from DKK 445/month'], ['{foto|Photo day}', 'DKK 4,695 or 7,995', '30 or 50 photos'], ['{foto|Video filmed at your place}', 'from DKK 3,995', '4 videos cost DKK 13,995'],
            ['{foto|AI video}', 'from DKK 2,395', '4 videos cost DKK 7,995'], ['{3d|A home in 3D}', 'DKK 1,995 per home', 'DKK 1,495 with 10 or more listings a month'], ['Translation', 'from DKK 595 per page', '10 pages cost DKK 4,695'], ['Presentation or brochure', 'from DKK 3,995', '10 pages. 25 pages cost DKK 7,995']],
         'Ad budgets for Google and Meta, the domain and paid booking systems are not included.', None, 'prisliste'),
        ('faq', [
            ('How do we pay?', 'One-off purchases: 50% when we start and 50% on delivery. Monthly packages and ongoing services are invoiced monthly in advance, with 8 days to pay.'),
            ('How long is the lock-in?', 'The monthly packages have 12 months and then 1 month’s notice. Website care, the QR menu, social media, the AI phone and the AI chat have no lock-in and 1 month’s notice.'),
            ('What happens if we stop?', 'You keep what you have paid for: website, domain, profiles, photos and video. We help you move it.'),
            ('Can we put together our own package?', 'Yes. On the page <a href="{sprogpriser}#byg">build your own package</a> you can add and remove services and get up to 15% off.'),
            ('Does the first chat cost anything?', 'No. It is free, and nothing is binding until you say yes in writing.')])])

T['om'] = dict(
    titel='About Wasla: Ali, the driving school and how we work',
    besk='Wasla is based in Lyngby. Ali started his own business in Denmark and runs the driving school SikkerTrafikant. Read how we work and what we promise.',
    navn='About Wasla', kick='About Wasla', h1=('Wasla means', 'connection.'),
    lead='We connect your business with customers. You do what you do best. We handle your website, Google and social media.',
    knapper=[('#kontakt', 'Book a free chat'), ('cases', 'See cases')], vis=None,
    dele=[
        ('del', 'om'),
        ('kort', 'What we promise', ('Six rules', 'we stick to.'), None, [
            ('It is yours', 'Website, domain, profiles, photos and video are yours once they are paid for.'), ('No passwords', 'You give us access as a user and can remove it with one click.'),
            ('Fixed price', 'No hidden fees and no hourly rate running in the background.'), ('One contact', 'Ali knows you and usually replies within one working day, in Danish, English or Arabic.'),
            ('You approve first', 'Posts and texts only go out when you have said yes, unless we have agreed otherwise.'), ('Honest promises', 'We promise the work, but never a ranking nobody can guarantee.')]),
        ('lister', 'How we work', ('A person decides.', 'The machine helps.'), None, [
            ('Ali', ['Talks to you', 'Chooses the direction', 'Signs off on the finished result']), ('AI', ['Makes drafts and writes code', 'Tests the site on phone and computer', 'Reads receipts before Ali checks them'])], None),
        ('faq', [
            ('Where are you based?', 'In Lyngby, north of Copenhagen. We work all over Denmark, mostly by phone and video.'),
            ('Who have you worked for?', 'The driving school SikkerTrafikant is Ali’s own, and <a href="/en/cases/frisoer-number-1/">Frisør Number 1</a> is a hair salon in Kokkedal. The rest on the <a href="{cases}">cases</a> page are demos and projects of our own, and it says so there.'),
            ('Which languages do you speak?', 'Danish, English and Arabic. The prices can also be read in <a href="{sprogpriser}">Kurdish and Turkish</a>.')]),
        ('ogsaa', ['ydelser', 'cases', 'eksempler', 'priser'])])

T['kontakt'] = dict(
    titel='Contact Wasla: call, write or book a chat',
    besk='Call +45 60 48 44 70, write on WhatsApp or send a message. Ali usually replies within one working day, in Danish, English or Arabic.',
    navn='Contact', kontakt_top=True,
    dele=[
        ('trin', 'What happens next?', ('From a message', 'to a fixed price.'), None, [
            ('Ali calls you', 'Usually within one working day. Tell him what you do and what the problem is.'), ('You get three suggestions and one price', 'We look at your Google profile, reviews and website first.'), ('You decide', 'Nothing is binding until you say yes in writing.')]),
        ('faq', [
            ('Does it cost anything to talk to you?', 'No. The first chat is free.'), ('Can we meet?', 'Yes. In Lyngby or at your place. Otherwise by phone or video.'), ('What should we have ready?', 'The address of your website or Google profile, if you have one. Otherwise the name of the business is enough.'),
            ('What do you use our details for?', 'Only to reply to you. Read the <a href="{privat}">privacy policy</a> (in Danish).')]),
        ('ogsaa', ['priser', 'ydelser', 'tjek', 'om'])])

T['tjek'] = dict(
    titel='Free check: how fast is your website? | Wasla',
    besk='Enter your address and see in 30 seconds how fast your site is on a phone and how easy it is for Google and customers to read. Free, no sign-up.',
    navn='Free check', over='hjemmesider', kick='Free check · 30 seconds', h1=('How fast is', 'your website?'),
    lead='Enter your address. We measure speed, Google-friendliness and accessibility with Google’s own tool, right here on the page.', knapper=[], vis='tjek', boks=('Your website', 'Free, no sign-up. It takes 15–30 seconds.'),
    dele=[
        ('kort', 'The three numbers', ('What they', 'mean.'), '90–100 is good. 50–89 can be better. Below 50, something needs fixing.', [
            ('Speed on a phone', 'How long customers wait on an ordinary phone before they can use the site.'), ('Google-friendly', 'Whether Google can read the site: title, description, links and text.'), ('Accessibility', 'Whether everyone can use the site, also with poor eyesight or a screen reader.')]),
        ('tabel', 'Is the number low?', ('These are', 'the usual reasons.'), None, ['The reason', 'What helps'], [
            ['Large pictures', 'Save them smaller and in a newer format. It is often the quickest improvement.'], ['Too many plug-ins', 'Remove the ones you don’t use. Each of them loads something customers have to wait for.'],
            ['Slow hosting', 'Move the site to a server that responds faster.'], ['Video and maps at the top', 'Show a picture first and load the rest when the customer taps.']],
         'If you would rather not do it yourself, <a href="{drift}">we look after your site</a> from DKK 245 a month.'),
        ('faq', [
            ('Do you save our address?', 'No. It is sent to Google’s tool, which measures the site, and we don’t save it.'), ('Why do we get a different number next time?', 'It varies a little, because the network and the server are not always equally fast. Measure twice.'),
            ('Is a high number enough to be found?', 'No. Speed helps, but content, reviews and a good <a href="{google}">Google profile</a> matter too.'), ('Can you look at more than speed?', 'Yes. The page <a href="{sprogpriser}#tjek">How easy are you to find?</a> has 11 questions and gives you the three most important things to fix.')]),
        ('ogsaa', ['drift', 'hjemmesider', 'google', 'priser'])])

FORSIDE = dict(
    hjemmeside='Website', fliser=['hjemmesider', 'drift', 'google', 'some', 'foto', 'kort', 'telefon', 'chat', 'bog', 'qr'],
    ydelser=('Services', ('What do', 'you need?'), 'Tap what you are missing. Every service has its own page with the price and what is included. Prices exclude VAT.'), alle_ydelser='See all services',
    eksempler=('Examples', ('Try a site', 'from your industry.'), 'Four of our 33 examples. The businesses are made up, but the sites work. Each has its own style and a feature that fits the industry: ordering, booking or a web shop.'), eks=['pizza', 'frisor', 'sauna', 'mode'], alle_eksempler='See all 33 examples',
    priser=('Prices', ('The price is right here.', 'And it sticks.'), None),
    pakker=[('All-in-one', 'DKK 3,495/month', 'new website, Google profile, photo day and 3 posts a week'), ('Visible', 'DKK 1,795/month', 'Google profile, replies to reviews and an NFC sign'), ('Website only', 'from DKK 9,495', 'one-off · website care from DKK 245/month'), ('Social media only', 'from DKK 795/month', '3 posts and 3 stories a week')],
    prisnote='Prices exclude VAT. The monthly packages cost DKK 0 to set up and have a 12-month term. <a href="{priser}">See all packages and prices</a>.')
