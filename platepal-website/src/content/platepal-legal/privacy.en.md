# Privacy Policy – PlatePal

Version app 1.3 · Effective: 20 December 2026

## 1. Controller

Mike Busam (Google Play developer name: MrLappes)
Email: info@plate-pal.de

## 2. Overview

PlatePal is a social app for sharing meals ("plates"), inviting others to join, chatting, managing friends and groups, and rating hosts and meals. You need an account to use it. PlatePal has no ads and no analytics or tracking SDKs, and we do not sell data. We send crash reports for fixing bugs only if you agree (see below).

With app 1.3 we rebuilt PlatePal around privacy. The main principles: you decide who sees you (open or private profile, vegan circle). Only guests you have accepted see your exact address. Anything sensitive (allergies, diet filters, the vegan statement, AI suggestions) exists only with a clear, revocable consent. And every kind of data has a period after which it is deleted (section 7).

## 3. Data we process

For each feature we state the purpose, data, legal basis, recipients and retention. The legal bases are summarised in section 5, all periods are in the table in section 7.

### 3.1 Account

- **Data:** email address and password (the password is handled only by Firebase Authentication; we never see it) or your Google account identifier when you sign in with Google, the sign-up time, the time of your last sign-in, and whether your email address is confirmed. Your email address is stored in an area only you can read. When you sign up, you confirm with checkboxes that you accept the Terms of Use and this Privacy Policy and that you are at least 18; we store the time of acceptance (`termsAcceptedAt`) and the version of the terms (`termsVersion`) as proof and so we can ask you to accept again after material changes. The age confirmation is not stored separately.
- **Purpose and legal basis:** providing the account and sign-in (Art. 6(1)(b) GDPR); proof of acceptance of the terms (points (b) and (f)).
- **Recipients:** Google as processor (Firebase). **Retention:** until you delete your account; unconfirmed and long-inactive accounts are cleaned up (section 7).

### 3.2 Profile: card, full profile and private profile

- **Data:** username, profile picture, description, food preferences, an optional location, links to Facebook, Instagram or X/Twitter, your level and rating data, friends, groups and blocked users. Friends, block list, your plate lists and settings are readable only by you.
- **Two views:** the server automatically derives two views from your profile. The **card** is seen by everyone who may see you at all: display name (by default the first word of your username; you can change it), trust level, rating summary, month you joined, number of plates cooked and attended, an optional vegan leaf, a possible AI photo hint (3.13) and, for an open profile, name and photo. The **full profile** (name, photo, description, food preferences, city, links, deck settings) is seen by everyone who may see you if your profile is open; if it is private, only by friends and people you currently share a table with (until 7 days after the meal).
- **Private profile:** strangers then see only the card, with a blurred photo (a 64×64 pixel image made from a 12×12 downscale, not reversible) or no photo. When you make your profile private, we replace your profile photo with a new file and delete the old one so that links seen earlier stop working. Ratings and trust level stay on the card: someone opening their home needs a basis for the decision. You can also choose whether you appear in search and whether only contacts may message you.
- **Blocking** hides profile, plates and chat in both directions; the blocked person is not told. We removed other people's online status, friend lists on other profiles and "mutual friends".
- **Purpose and legal basis:** providing the profile and social features, controlling visibility according to your settings (Art. 6(1)(b) GDPR). **Recipients:** other members only under the rules above and in section 4; Google as processor. **Retention:** until you delete your account.

### 3.3 Trust levels

- **Purpose:** hosts and guests should be able to tell whether an account is new or has experience on PlatePal, and new accounts should not get access to everything at once (protection against fake accounts and harassment).
- **Data and calculation:** the server calculates a level from 0 to 3 daily and on certain events (email confirmed, a rating, a report decision) from these signals: email address confirmed, account age, number of completed shared plates and of different people at them, average rating as host (from three ratings), upheld reports in the last 180 or 365 days, suspended or not. Level 0 "New": signed up. Level 1 "Confirmed": email confirmed. Level 2 "Known": a member for at least 14 days and one completed plate. Level 3 "Trusted": a member for at least 60 days, three completed plates with three different people and no upheld report in the last year. We use no ID documents, phone numbers or the like. Open reports never lower a level.
- **Who sees what:** others see your level as a label on your card, not the individual signals. The level describes activity on PlatePal; it is not a check of the person. Hosts can set per plate that only members from a given level see it; friends, invited guests and group members are exempt.
- **No automated decision with legal effect:** the level is calculated automatically but has no legal or similarly significant effect (Art. 22 GDPR): it does not suspend an account and deletes nothing. At most it can mean that a host who set a minimum level does not show you their plate. Suspensions, reversals and deletions are always decided by people on the support team. If you think a level is wrong, write to us in the in-app support chat (Settings → Support chat) or by email; a person will look at it.
- **Legal basis:** Art. 6(1)(b) and (f) GDPR (a safe, usable service). **Retention:** recalculated daily, deleted with the account.

### 3.4 Vegan statement and vegan circle

- **What it is:** "I live vegan" is your own deliberate statement in your account. It is self-declared; PlatePal cannot verify it and says so everywhere. It is separate from the private diet filter "vegan mode" (3.5), which is never used for access decisions, and from the public vegan leaf on your profile (its own consent).
- **What for:** with the statement you can switch on the **vegan circle** ("Only people who live vegan and my friends can see me"): everybody else then finds neither your profile nor your plates and cannot message you or send you a friend request. You can also see members of the circle and request seats at tables a host has opened only to guests who live vegan. Existing chats, groups and hosts you already joined can still see you.
- **How it works:** it requires the consent `veganDeclaration` and a confirmed email address. The statement protects you immediately; you see other members of the circle after a waiting period of 72 hours. You can withdraw it at any time (effective at once, which also switches off the circle and the leaf), but change it at most twice within 30 days. If someone has reported you ("Claims to be vegan"), a person on the team can reset the statement; this is never automatic, and you can object through "Send feedback".
- **Faster approval (optional):** if you do not want to wait 72 hours, you can ask in the support chat; the team can approve you at once and records who did so, when and why. You can additionally confirm your Instagram account: you give your Instagram name, we generate a one-time code (valid for 7 days) that you put in your Instagram bio; the team checks it and confirms. We store the Instagram name, a hash of the code, status, reviewer and time of the decision; only you see the code itself. Only the team sees the Instagram name. We delete it 30 days after the decision unless you separately allow it to be shown on your profile.
- **Legal basis:** your consent (Art. 6(1)(a) GDPR). A diet alone is usually not a special category under Art. 9 GDPR; but because the statement can reveal something about beliefs, we treat it as a precaution as if Art. 9 applied: only with explicit consent (additionally Art. 9(2)(a)), never for advertising or analysis, accessible only to the server and (for approval and reports) the support team, and removed at once on withdrawal. For the Instagram confirmation: Art. 6(1)(a) (you start it yourself). **Recipients:** support team (only for approval and Instagram checks); Google as processor. **Retention:** the statement until you withdraw it or delete your account; Instagram data 30 days after the decision.

### 3.5 Allergies and diet filters (health data)

- **Allergies:** allergies you enter are health data under Art. 9 GDPR. We store them only with your explicit consent (Art. 9(2)(a) GDPR), in your private area that only you can read. Unlike earlier versions, allergies are **no longer visible to others on your profile**. A host sees them only if you explicitly share them in a seat request (3.7). You can withdraw consent at any time; the allergies are then deleted at once, including in open requests.
- **Diet settings:** exclusions (e.g. meat, dairy), allergens for the filter, "halal-friendly" and vegan mode stay on your device by default. Only with your consent (Art. 9(2)(a) GDPR) do we store them in your private area so they apply on all your devices; on withdrawal we delete them there and the local copy stays. Filtering plates in the feed happens on your device; the settings are not passed on to hosts or other users and are not used for access decisions. Only if you explicitly allow the **vegan leaf** on your profile and have made the vegan statement (3.4) does a public leaf appear on your card (consent, off by default).
- **Changes to a consent text:** if the text of a consent changes materially, we ask again. Until you confirm, we stop using the data; data already stored is deleted 30 days after the notice if you have not confirmed.
- **Recipients:** only you (and Google as processor). The support team never reads this data.

### 3.6 Collectible cards (Deck)

- **Data:** every plate you host becomes a card after the meal. Its glaze (rarity tier) is computed on the devices from the plate data (guests, ratings, average, returning guests, date) and is not stored separately. Stickers you place on a card are stored with the plate.
- **What others see:** the Deck shows others only finished cards with photo, title, month and year, glaze, guest count and at most the city – no address, no exact time and no guest list. The app fetches other members' Decks through the server, which checks visibility, blocks, private profile and groups. Under **Settings → Deck** you can hide the Deck or hide single cards; with a private profile only friends see the Deck.
- **Anonymise a card:** per card or for all past cards at once you can remove the photo (the file is deleted), description, ingredients, allergen details and the exact map point. The date is cut to the month (1st, 12:00). This is final. Title, public area (city), glaze, stickers, guest count and rating data remain; instead of the photo the card shows a drawn plate.
- **Legal basis:** Art. 6(1)(b) GDPR. **Retention:** until you delete the plate or your account; you can anonymise at any time.

### 3.7 Seat requests, allergies for the host, and acceptance

- **Flow:** before requesting a plate you see a preview of what the host sees of you. The host receives the request with your card (display name, blurred photo or initial if your profile is private, trust level, rating, "member since", possibly vegan leaf and AI photo hint) and your optional message (up to 300 characters). They see your full profile only if you explicitly allow that in the request (or they set "only requests with a visible profile" and you choose to). Each person can have at most 10 open requests and 3 per plate (abuse protection).
- **Sharing allergies (consent per request):** only if you explicitly tick "Share my allergies for this plate" (Art. 9(2)(a) GDPR) does the list shown go to that one host, and only to them. We delete it 24 hours after the meal, and at once if the request is declined or withdrawn, expires, or you choose "Stop sharing allergies".
- **After acceptance** host and guest see each other's full profile and can message each other; you see the address (3.8). Seven days after the meal both are back to the card unless you are friends. A decline shows only the neutral note "Your request was not accepted", without a reason.
- **Retention:** requests expire at the meal or after 14 days and are deleted 30 days after the meal (section 7). **Legal basis:** Art. 6(1)(b) GDPR; for allergies Art. 9(2)(a).

### 3.8 Plates, address and location

- **Plates:** title, description, ingredients, allergens, image, time, capacity, invitations, participants, favourites and ratings (including an optional comment; for new ratings we no longer store the rater's name with the rating, the host sees them through their card). Your settings per plate decide who may see and request it: visibility for groups, minimum trust level, table for guests who live vegan, "only requests with a visible profile".
- **Exact address:** the exact address and your note for guests (doorbell, floor) are kept in a separate protected area of the plate. Only you as host and the guests you accepted can read them. Invitees and requesters cannot. If a guest leaves the plate or is removed, access ends at once. We delete address and note **48 hours after the meal**.
- **Publicly visible:** to everyone who may see the plate we show only the area (city, optionally district) and an approximate point for the map and distance filter. The point is rounded on your device to a grid whose size you choose (about 1, 5, 10 or 20 km); at 10 and 20 km we show the region instead of the town where we know it; the server then shifts it by a small, seemingly random amount within that grid cell. The shift depends only on you and the cell, not on the position inside it, so even a series of plates from the same kitchen reveals nothing beyond the cell. We store exact coordinates nowhere. The map shows a circle instead of a pin; distances read "approx. 3 km" or "near you".
- **Determining the location:** you can tap "Use current location" (only with your operating system's permission) or type a place. From version 1.4 the app only asks for your approximate location for this and fills in only the city and district; you enter the street and number yourself. In both cases the conversion between address and position is done by your operating system's geocoding service through the "geocoding" package (Android: the system Geocoder, usually backed by Google services; iOS: Apple). If that fails, the plate has no map point but can be found by city. For "Open in maps" the app opens your maps app with the address text. For plates created with earlier app versions we cleaned up during the switch: exact addresses are no longer in the public part.
- **Your location in the feed:** for the distance filter, the distances shown and the map, the app uses your device location only if you grant permission, and only on your device. It is never sent to us or stored.
- **Photos:** pictures you take with the camera or pick from your gallery are resized and uploaded; metadata such as the shooting location (GPS) is not sent along. We additionally re-encode profile photos on the server and strip metadata (EXIF, including GPS).
- **Legal basis:** Art. 6(1)(b) GDPR; location and camera only with your permission (point (a)). **Recipients:** guests and hosts as described; Google as processor; your operating system's geocoding service. **Retention:** address 48 hours after the meal, plate until you delete it (section 7).

### 3.9 Friends, groups

- **Friend requests:** who sent a request to whom and when, until it is accepted, declined or withdrawn; unanswered requests and group invitations are deleted after 90 days. Both people involved can see it. Friendships are mutual: only after acceptance are you on each other's friend list. So that nobody can flood someone with notifications through repeated requests, we store per pair of users when a request notification was last sent; this entry is deleted automatically after about 30 days.
- **Groups:** name, description, image, location, settings, members, admins and invitations. Members appear in group lists through their card; whoever may not see you sees "PlatePal member".
- **Legal basis:** Art. 6(1)(b) GDPR (notification cooldown: point (f)).

### 3.10 Chats and support chat

- **Data:** messages, shared plates, invitations and seat requests (as cards that contain only identifiers; the texts come from the plate), join requests, read receipts, whether you are online and which chat is open (so you don't get duplicate notifications there; other users can no longer see your online status). Chats are stored in the Firebase Realtime Database on Google's servers (region europe-west1). Google encrypts them in transit and at rest, but they are **not end-to-end encrypted**: technically, Google as our processor and the developer, in administering the service, can access the data. According to the database rules, only the two participants can read a conversation; the support team reads only reported messages (3.12) and the support chat.
- **Who may write to you:** by default every member who may see you. You can switch to "Contacts only" (friends and people you share a plate with). In the vegan circle only circle members and contacts may write to you.
- **Message timer:** every one-to-one chat has a timer: messages are deleted automatically after 12 months (default and maximum). Either participant can shorten it to 90 days, 30 days, 7 days or 24 hours; a change appears as a notice in the chat and also applies to messages sent earlier.
- **Support chat:** in the app you can write to the PlatePal team (e.g. for faster approval for the vegan circle, questions or problems). The support chat works like a one-to-one chat but its timer cannot be shortened: messages are deleted after 12 months. Please never send passwords there.
- **Legal basis:** Art. 6(1)(b) GDPR; support chat additionally point (f). **Retention:** see the timer; the conversation disappears completely as soon as either participant deletes their account.

### 3.11 Notifications (push)

- **Purpose and data:** for messages, requests and reminders we store a Firebase Cloud Messaging push token in your private area. This happens only after your consent ("Notifications"), before the system prompt appears. Without consent there are no push messages, only in-app notes. Plate reminders are scheduled locally on your device.
- **Neutral texts:** push messages contain no message text, names, plate titles or allergies. The server sends only a fixed text key ("New message", "New seat request", "You're in", "Your request was not accepted") that your device shows in your language.
- **Legal basis:** Art. 6(1)(a) GDPR and Section 25(1) TDDDG; withdrawable at any time. **Recipients:** Google (Firebase Cloud Messaging) and your operating system's push service. **Retention:** until sign-out, withdrawal, or 90 days without renewal.

### 3.12 Support team, reports and blocks

- **Reports and blocks:** reports about users, plates, groups, chat messages and AI suggestions (reason, details, time, your user ID and the ID of what you reported) and the list of users you blocked. When you report a chat message, the report contains a quote of the message and a reference to the chat and the message, so the team can check the message actually stored. Reasons include "Claims to be vegan" and "Profile seems fake". Open reports change neither trust level nor access; a person decides.
- **Support team and roles:** the team works in a separate administration area with its own sign-in and the roles "support" and "admin". It handles reports, photo review requests, vegan statements and Instagram confirmations and the support chat, and sees the status of the deletion runs. The team **never** reads your allergies, addresses, consents or chats, except reported messages and the support chat.
- **Audit log:** every team action goes through a function that records actor, action, target, reason and time in a log, to rule out misuse and keep things traceable. The log is kept for 3 years.
- **Legal basis:** Art. 6(1)(f) GDPR (a safe community, accountability under Art. 5(2)); periods are in section 7. **Recipients:** only the team (and Google as processor).

### 3.13 AI photo hint

- **Purpose:** hosts and guests should notice profiles whose photo may be AI-generated (protection against fake profiles).
- **How:** at present we check only the image's metadata: before resizing, the app reads whether the file carries provenance information pointing to an AI tool (e.g. C2PA/IPTC labelling or generator entries in the metadata) and reports only that result ("AI-labelled", "camera", "no information") with the upload. Our server additionally reads the same metadata (provenance information only, no image content). No model currently analyses the image content; if we introduce one, we will update this policy first. The check runs only in our own functions in the EU region europe-west1, with no third party. We do not check plate photos.
- **Result:** "may be AI-generated", "unlikely" or "unknown". Others see a neutral note for "may be", with the statement that the estimate can be wrong. You see a note on your own profile. Members can choose to hide such profiles from search and friend requests; a host always receives seat requests, with a note.
- **Never automatic:** the hint does not suspend an account, does not change a trust level, does not block an upload and never hides you from hosts. There is therefore no automated decision with legal or similarly significant effect (Art. 22 GDPR). If you think the hint is wrong, choose "Request a review" on your profile (objection): a person on the team looks at the photo and can remove or confirm the hint.
- **Legal basis:** Art. 6(1)(f) GDPR (fraud and abuse protection). **Retention:** as long as the photo is your profile photo; review requests 90 days after the decision.

### 3.14 AI suggestions (optional, our own server)

- **Purpose and data:** when you tap "Auto-fill All" or "Get Allergens", we send your dish's title and description, or its ingredient list, and the app language to our own AI model. Your name, email address and user ID are not sent to the model.
- **Where:** the model (Gemma 4 E4B, an openly available model that we run ourselves) runs on our own computer in Germany. The request travels encrypted from our Firebase functions (region europe-west1) through our server at Hostinger in Frankfurt am Main (processor) to that computer. No AI provider receives your texts; Google, which published the model, receives nothing either.
- **Storage:** we do not store the texts or the answers and do not use them for training. Our AI server only logs the time, status and duration of a request, no content.
- **Consent:** before first use the app shows a consent (version 2). Consents given for DeepSeek until 21 December 2026 no longer count; the app asks again. Without consent the buttons are locked and everything else works as before. You can withdraw at any time.
- **Safety filter:** before anything is sent, our server checks the input: it must not be too long and must not contain email addresses, phone numbers, links, IBANs, @-handles, credentials or instructions to the AI. We do not send such input. The answer must follow a strict format, otherwise we do not show it. Suggestions are labelled "AI suggestion – please check" and stay editable.
- **Abuse protection:** we count AI requests per user and day (user ID, date, count, number of rejected inputs); after 5 rejections in one day AI suggestions pause until the next day. The counters are deleted after 30 days.
- **Legal basis:** your consent (Art. 6(1)(a) GDPR); the counters Art. 6(1)(f) GDPR.
- **Until 21 December 2026** the texts were sent, with your explicit consent (Art. 49(1)(a) GDPR), to DeepSeek (Hangzhou DeepSeek Artificial Intelligence Co., Ltd., People's Republic of China). We have no influence on storage there and cannot retrieve texts already sent.

### 3.15 Managing consents

- Under **Settings → Privacy → Consents** you see all your consents with their dates, can withdraw each one (as easily as giving it) and view the history. Nothing is pre-ticked, there is no "Accept all", and "Not now" never costs you a core feature.
- **Consents:** store allergies, share allergies per seat request, store diet filters in your account, vegan statement, vegan leaf, show Instagram name on the profile, AI suggestions, notifications, crash reports, device location for a plate. **Settings based on the contract** (Art. 6(1)(b)), found in the same place: open or private profile, Deck visible, appear in search, who may message you, photo before approval.
- **Proof:** for each grant or withdrawal we store purpose, text version, decision, time and, where applicable, language, app version, screen and reference (e.g. plate ID). The log cannot be changed afterwards and serves as proof under Art. 7(1) GDPR. Consents for crash reports and device location apply to your device only and are not uploaded.
- **After account deletion** only a minimal history (purpose, version, yes/no, time) remains from the log, under a hashed identifier, for 3 years from the end of the year of deletion (Art. 7(1), Art. 17(3)(e) GDPR; limitation §§ 195, 199 German Civil Code).

### 3.16 Crash reports, feedback, technical data

- **Crash reports (optional, off by default):** when the app crashes and you have agreed, Firebase Crashlytics (Google) sends a report about the state of the device and app at the time of the crash: error message and stack trace, app version, device model, operating system version, free memory, time and a random (pseudonymous) Crashlytics installation ID. Crash reports are not linked to your account; we do not send your user ID, name or email address. Nothing is sent without your consent: after your first sign-in the app asks you once. You can change your choice at any time under **Menu → Settings → Send crash reports**; if you switch it off, no further reports are sent. Google processes the reports on our behalf (see section 6). Legal basis: Art. 6(1)(a) GDPR and Section 25(1) TDDDG. Retention: 90 days (set by Google).
- **Feedback (voluntary):** when you send a message via **Settings → Send feedback**, we store the category, message, time, app version, platform, app language, optionally your operating system version, and your user ID so we can follow up with you. The text is kept to improve the app; **12 months after sending, or when you delete your account, we remove the link to you** (user ID, email address, device and build details, contact data in the free text), so that the rest no longer identifies anyone. Legal basis: Art. 6(1)(f) GDPR. Please do not put personal data in the text.
- **Technical logs:** our servers log identifiers, counters and error codes, but no message texts, addresses or email addresses. Retention 30 days (Art. 6(1)(f) GDPR). We currently make no database backups.

## 4. Who can see your data

- **Card:** all signed-in members who may see you. That is everyone except blocked people and, if you use the vegan circle, members outside the circle.
- **Full profile and Deck:** with an open profile the same members; with a private profile friends and people you currently share a table with (until 7 days after), and hosts to whom you show your profile in a request.
- **Plates:** members within your settings per plate (public, certain groups, minimum trust level, table for guests who live vegan). Plates shared only with certain groups are visible only to their members. A plate someone may not see is indistinguishable for them from one that does not exist.
- **Exact address:** only you as host and the guests you accepted, until 48 hours after the meal.
- **Allergies:** only you. A host sees them only if you share them in a seat request, until 24 hours after the meal.
- **Diet settings, vegan statement, email address, push token, consents:** only you (the server uses the vegan statement to enforce the circle).
- **Chats:** only the two participants.
- **Feedback, reports, photo review requests, support chat, vegan fast-track requests, Instagram confirmations:** the developer and the support team he appoints (roles "support" and "admin"); for a reported chat message the stored message itself, but no other messages of that chat. Crash reports are visible only to the developer.
- **Google** as processor, as far as data is on its servers (section 6).

## 5. Purposes and legal bases

- Providing the app and its features, including profile, card, seat requests, address for accepted guests, Deck and chats (Art. 6(1)(b) GDPR).
- Trust levels, safety, abuse prevention, handling reports, the AI photo hint, limiting AI usage, the log of team actions, technical logs (Art. 6(1)(f) GDPR; our legitimate interest is a safe community and a service that stays fair to use; right to object under Art. 21 GDPR, for the AI photo hint through "Request a review").
- Handling your feedback and support requests (Art. 6(1)(b) and (f) GDPR; our legitimate interest is an app we improve based on your feedback).
- Allergies and diet filters in your account, sharing allergies with a host, the vegan statement: only with your explicit consent (Art. 9(2)(a) and Art. 6(1)(a) GDPR; the vegan statement is treated that way as a precaution, see 3.4). Withdrawal at any time, with immediate deletion of the stored data.
- Vegan leaf, Instagram name on the profile and Instagram confirmation (Art. 6(1)(a) GDPR).
- AI suggestions: consent (Art. 6(1)(a) GDPR), version 2 for our own model; until 21 December 2026 also for the transfer to DeepSeek in China (Art. 49(1)(a) GDPR).
- Push notifications and crash reports only with your consent (Art. 6(1)(a) GDPR and Section 25(1) TDDDG). You can withdraw it at any time in the settings.
- Location, camera and photos only with your consent via the operating system's permissions (Art. 6(1)(a) GDPR). You can withdraw consent at any time in your system settings.
- Storing your acceptance of the Terms of Use and proof of your consents, for a limited time also after account deletion (Art. 6(1)(b) and (f), Art. 7(1), Art. 17(3)(e) GDPR).
- Deleting data that is no longer needed and cleaning up unconfirmed or long-inactive accounts (Art. 5(1)(e), Art. 17(1) GDPR).

## 6. Service providers and transfers

- **Google Firebase** (Google Ireland Ltd. / Google LLC): Authentication, Cloud Firestore, Realtime Database, Cloud Storage, Cloud Functions, Cloud Messaging and Crashlytics. Databases, files and functions are hosted in region europe-west1 (Belgium), including the functions for trust levels, requests, deletion runs and the photo check. Authentication, push notifications and crash reports may be processed worldwide; Google relies on the EU-US Data Privacy Framework and standard contractual clauses for transfers to the US. Google acts as our processor (including for Crashlytics).
- **DeepSeek** (Hangzhou DeepSeek Artificial Intelligence Co., Ltd., People's Republic of China): until 21 December 2026 the recipient of dish texts for AI suggestions, only with your explicit consent (Art. 49(1)(a) GDPR, no adequacy decision for China). Since then we send nothing to DeepSeek (3.14).
- **Hostinger** (Hostinger International Ltd., Cyprus; data centre Frankfurt am Main): runs our server, through which AI requests travel encrypted to our own AI computer in Germany, and the PlatePal Tracker server (section 10). Processor under Art. 28 GDPR; the content of AI requests is not stored there.
- **OpenStreetMap** (OpenStreetMap Foundation, United Kingdom): when you open a map (in the feed, on a plate or as a preview while offering one), it loads map tiles from tile.openstreetmap.org. The tile server receives your IP address, the app's identifier and which map areas are loaded, but no data from your account. The UK is covered by an EU adequacy decision.
- **Google Sign-In** and your operating system's geocoding service (on Android usually Google, on iOS Apple), when you use them.
- **PlatePal Tracker** only if you activate the connection (section 10).

## 7. Retention and deletion

We keep your data while your account exists and then delete it as soon as we no longer need it. Each period below is enforced by an automatic deletion run whose execution we monitor. You can delete your account at any time in the app under **Menu → Settings → Delete Account** (or without the app, see [Delete your account](https://plate-pal.de/app/delete-account)). This deletes your sign-in account, profile and card, private area (including allergies, consent state, trust data and push token), profile pictures, plates you created with their images and ratings, ratings you gave, your link to feedback, your AI usage counters, your block list, your friend requests, your seat requests and your one-to-one chats (including your chat partner's messages in those chats), and removes you from friend lists, circles and groups; if something fails, the system retries for up to 7 days and checks daily for leftovers.

### Account and profile

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Account, profile, card, settings, friends, block list, plate lists | until account deletion (in the app or via “Delete account”); done within minutes, retried for up to 7 days if something fails | Art. 6(1)(b); Art. 17(1)(a) |
| Anything left behind by a failed cleanup | found and deleted within 24 hours | Art. 17(1) |
| Accounts whose email was never confirmed and that never joined or hosted a plate | 30 days after sign-up (the address may belong to someone else) | Art. 5(1)(e) |
| Inactive accounts | 24 months without sign-in, then a notice by push notification if you allowed push (we do not send e-mail for this), and 30 more days; signing in at any time during that period stops the deletion | Art. 5(1)(e) |
| Replaced or removed profile photo; uploads never attached to anything | at once by the app, at the latest after 24 hours | Art. 17(1)(a) |
| AI photo estimate | as long as that photo is your profile photo | Art. 6(1)(f) |
| Photo review requests | 90 days after the decision | Art. 6(1)(f) |
| Trust level and its signals | recomputed daily; deleted with the account | Art. 6(1)(b), (f) |
| Vegan statement | until withdrawn or account deletion | Art. 9(2)(a); Art. 17(1)(b) |
| Push token | until sign-out, 90 days without renewal, or withdrawal of consent | § 25(1) TDDDG, Art. 6(1)(a) |

### Health and diet data

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Allergies in your private area | until consent is withdrawn (deleted at once) or the account is deleted | Art. 9(2)(a); Art. 17(1)(b) |
| Allergies shared with a host in a seat request | 24 hours after the meal; at once when the request is declined, withdrawn or expires, or you stop sharing | Art. 9(2)(a); Art. 17(1)(a) |
| Diet filters in your account | until consent is withdrawn (deleted at once) or the account is deleted | Art. 9(2)(a) |
| Art. 9 data whose consent text changed and was not confirmed again | 30 days after the change was shown | Art. 7, 17(1)(b) |

### Plates and addresses

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Upcoming plate, its photo, ratings, requests, address | until the host deletes the plate (at once) or the account | Art. 6(1)(b) |
| **Exact address and arrival note** | **48 hours after the meal** | Art. 5(1)(e); Art. 17(1)(a) |
| Seat requests (who asked, note, outcome) | unanswered: expire at the meal or after 14 days; all deleted 30 days after the meal | Art. 6(1)(b); Art. 17(1)(a) |
| Invitation lists on a plate | 30 days after the meal | Art. 17(1)(a) |
| Temporary profile visibility between host and guests | 7 days after the meal | Art. 6(1)(b) |
| Past plate as a Deck card (title, photo, area, date, counts, ratings) | until the host deletes the plate or their account; the host can anonymise a card at any time (photo, description, ingredients, allergens and exact map point removed, date cut to the month) | Art. 6(1)(b) |
| Who attended a past plate (guest IDs) | planned for an upcoming version: 24 months after the meal, then reduced to counts; a guest can remove themselves at any time | Art. 5(1)(c), (e) |
| Ratings | until the rater deletes the rating or their account, or the rated plate or host is deleted | Art. 6(1)(b), (f) |

### Chats

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Messages | by the chat's timer: 12 months by default; either participant may shorten it to 90, 30 or 7 days or 24 hours | Art. 5(1)(e) |
| Whole conversation incl. the partner's messages, read receipts, chat index | at once when either participant deletes their account | Art. 17(1) |
| Cards about a plate (invitation, seat request, rating request) | 30 days after the meal or after the plate was deleted | Art. 17(1)(a) |
| Unencrypted messages from before a later end-to-end encryption | own messages on request; otherwise the chat timer rule | Art. 17(1) |
| Online state, open chat | overwritten continuously; reset after 5 minutes of inactivity | Art. 6(1)(b) |
| Support chat | 12 months after sending (fixed timer) | Art. 6(1)(b), (f) |

### Reports and moderation

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Open report | until decided; closed and deleted after 12 months at the latest | Art. 6(1)(f); DSA Art. 16 |
| Dismissed report | 90 days after the decision | Art. 6(1)(f) |
| Upheld report: reporter ID, free text, message evidence | 90 days after the decision | Art. 6(1)(f); Art. 17(3)(e) |
| Upheld report: minimal record (reported account, reason category, action, dates) | 12 months after the decision, or after a suspension ended | Art. 6(1)(f); DSA Art. 17; Art. 17(3)(e) |
| Reporter ID when the reporter deletes their account | at once | Art. 17(1) |
| Open reports about an account that was deleted | 30 days | Art. 17(1)(a) |
| E-mail hash of a suspended account that was deleted | 12 months | Art. 6(1)(f) |
| Feedback | text is kept; the link to you (user ID, email, device details, contact data) is removed after 12 months or on account deletion | Art. 6(1)(f); Art. 5(1)(e) by anonymisation |
| Pending friend requests, pending group invitations | 90 days | Art. 5(1)(e) |
| Friend-request push cooldown | 30 days | Art. 6(1)(f) |

### Consents, AI suggestions, technical data

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Consent state and history | until account deletion | Art. 7(1) |
| Consent history after account deletion (purpose, version, yes/no, time; under a hashed ID) | 3 years from the end of the year of deletion | Art. 7(1), 17(3)(e); §§ 195, 199 BGB |
| AI suggestions (dish text and answers) | **not stored**; processed only for the request on our own server. Texts sent to DeepSeek until 21 Dec 2026: there according to its terms | Art. 6(1)(a) |
| AI usage and abuse counters (user ID, day, counts) | 30 days | Art. 6(1)(f) |
| Server logs (IDs, counts, error codes; no message text, addresses or email addresses) | 30 days | Art. 6(1)(f) |
| Crash reports (only with consent, not linked to the account) | 90 days (set by Google) | § 25(1) TDDDG, Art. 6(1)(a) |
| Deletion-run status (no personal data) | 90 days | — |
| Database backups | none are made; if point-in-time recovery is enabled later: 7 days | Art. 32 |

### Support and verification

| Data | Kept until | Legal basis (GDPR) |
|---|---|---|
| Instagram handle and verification code hash for the vegan fast track | 30 days after the decision, unless you show it on your profile (separate consent) | Art. 6(1)(a) |
| Support chat messages | 12 months after sending (fixed timer) | Art. 6(1)(b), (f) |
| Staff audit log (actor, action, target, reason) | 3 years | Art. 6(1)(f); Art. 5(2) |

### What remains after account deletion

Only: the hashed consent history (3 years), a minimal note about upheld reports about the account (account, reason, action, dates; up to 12 months), for suspended accounts a hash of the email address (12 months, so an immediate re-registration is noticed), and other people's own content (their plates, their ratings of plates that still exist, with you removed from guest lists). The log of team actions (3 years) contains no content of your account beyond an identifier, action and reason.

## 8. Your rights

You have the right to access (Art. 15 GDPR), rectification, erasure, restriction of processing, data portability (Art. 20 GDPR) and objection, and you can withdraw consent at any time. There is no access or export function in the app; send requests by email to info@plate-pal.de. We answer them within one month. You can also view, change and delete your profile data in the app at any time. You can also lodge a complaint with a data protection authority, for example the State Commissioner for Data Protection and Freedom of Information of Baden-Württemberg.

## 9. Children

PlatePal is intended for people aged 18 and over.

## 10. Connection with PlatePal Tracker (optional)

PlatePal and PlatePal Tracker (the nutrition diary app by the same developer) can be connected voluntarily when both are installed on the same phone.

- **Purpose:** bring plates where you were guest or host into the Tracker's diary.
- **Flow:** the connection starts in the Tracker. PlatePal shows you a confirmation screen with the masked email address of your Tracker account; it connects only once you confirm. For this, a function of ours creates a short-lived, signed token and sends it to the Tracker server; the app itself never handles the token.
- **Data on connection:** a pseudonymous reference to your PlatePal account (a checksum of your user ID, no name, no email address). On our side only the time of connection is stored, readable only by you.
- **Data per plate sent:** name and description of the plate, ingredient names, your role (guest or host) and the date of the plate. The photo is never sent. **Nothing is sent without your tap**; you send each plate yourself.
- **Recipient:** the operator of PlatePal Tracker, the same controller as here; the server is in Germany.
- **Legal basis:** your consent (Art. 6(1)(a) GDPR), voluntary and revocable at any time by disconnecting.
- **Retention and disconnecting:** the connection lasts until you disconnect it or delete your account; you can disconnect in PlatePal or in the Tracker. Sent plates sit in the Tracker's inbox for 30 days and afterwards in your diary under the Tracker's rules ([the Tracker's privacy policy](https://plate-pal.de/tracker/privacy)). Deleting your account removes the connection on both sides.

### 10.1 Technical flow of the connection and stored data
- **Flow:** the connection uses a PKCE flow and is started only by you, on the same phone. A PlatePal Firebase function mints a short-lived link token signed with Ed25519.
- **Tracker server:** the PlatePal Tracker backend (server in Germany, data centre in Frankfurt am Main) stores only an HMAC of your PlatePal user ID and the date of the connection.
- **PlatePal side:** Firestore holds only the time of the connection (`linkedAt`) under `TrackerLinks/{uid}`.
- **Disconnecting:** disconnecting deletes both entries.

### 10.2 Sending plates to the Tracker inbox
- **When:** only after linking, and only when you tap send in PlatePal yourself.
- **What:** PlatePal sends the plate's name, description and ingredient names, the plate's date and your role (host or guest), together with the HMAC reference, to tracker.plate-pal.de. For an anonymised plate only the name and date. No photo, no location, no nutrition data, no other personal data.
- **Retention:** at most 30 days, or until you import or delete the plate in the Tracker or disconnect.
- **Recipient:** the PlatePal Tracker backend, the same controller as here.

### 10.3 Deep-link sharing between the two apps
Sharing by deep link between PlatePal and PlatePal Tracker stays on your device. No server is involved.

## 11. Web app
PlatePal is also available in the browser at https://use.plate-pal.de. The web app uses the same account and the same Firebase backend as the app. This privacy policy applies to it, with the following additions.

### 11.1 What is stored in your browser
We use no cookies and no tracking. In your browser's storage we keep only what is technically necessary for the service (§ 25(2) no. 2 TDDDG); no consent is needed for this:

| Entry | Purpose | When |
|---|---|---|
| IndexedDB `firebaseLocalStorageDb` | your login session (Firebase Authentication) | after you sign in, until you sign out |
| IndexedDB `firebase-heartbeat-database` | a technical marker of the Firebase library (SDK version, date) sent with requests to Firebase | from the first visit |
| localStorage `firebase:host:…` | the address of the database server (Firebase Realtime Database) | from the first visit |
| localStorage `flutter.…` | your app settings, e.g. theme, language, consents | after you sign in |

You can delete these entries at any time in your browser settings; you will then have to sign in again.

### 11.2 No third-party content when loading
The web app loads its code, fonts and the Firebase library from our own address, not from third-party servers or CDNs. Connections go only to Google's Firebase services (see the section on Google Firebase) and, when you open the map, to the OpenStreetMap tile servers.

### 11.3 Sign-in with Google
If you sign in with Google, a Google sign-in window opens. Your browser then loads content from Google (including apis.google.com and accounts.google.com), and Google receives your IP address and browser data. This only happens if you choose this sign-in (Art. 6(1)(b) GDPR).

### 11.4 Address search and location
When you type an address in the web app or choose "Use current location", we send the address or coordinates to our server (Firebase Cloud Functions, region europe-west1). It forwards them to the Nominatim geocoding service of the OpenStreetMap Foundation (United Kingdom; EU adequacy decision) to find the coordinates or place name. OpenStreetMap receives no account data, only the address or coordinates, our server's IP address and a generic app identifier. We do not store or log the address or coordinates; to prevent abuse we only count requests per account and day. The legal basis is providing the function you asked for (Art. 6(1)(b) GDPR). Your browser only asks for your location when you tap the button and allow it; we only fill in the city and district from it.

### 11.5 What the browser version lacks
Push notifications, reminders and crash reports are not available in the web app. No data is processed for them there.

## 12. Changes

We update this policy when the app changes. The version published here applies. For material changes that affect a consent, we ask you again in the app.

Change log: December 2026: Trust & privacy (app 1.3)
