const reviewData = [
    // ==========================================
    // FICTION — LITERARY FICTION
    // ==========================================

    [1, 'Emily Carter', '2026-12-18', 5, 'A beautiful reminder to follow your dreams', 'A simple story on the surface, but its message stayed with me long after I finished reading. It made me think differently about personal goals and the courage it takes to pursue them.'],
    [1, 'Daniel Brooks', '2026-11-29', 4, 'Inspiring, though a little repetitive', 'I enjoyed Santiago’s journey and the philosophical ideas throughout the book. Some messages are repeated more than necessary, but the overall experience was meaningful.'],
    [1, 'Olivia Bennett', '2026-10-14', 5, 'One of those books you revisit', 'This is the kind of book that can mean something different depending on where you are in life. I especially liked the symbolism and the journey through the desert.'],
    [1, 'James Wilson', '2026-09-03', 5, 'A wonderful first read', 'An accessible and thoughtful novel. The writing is straightforward, but there are plenty of ideas worth reflecting on.'],
    [1, 'Sophia Reed', '2026-08-21', 4, 'Short but memorable', 'I finished it in two evenings. The story moves quickly and carries a positive message without becoming too complicated.'],

    [2, 'Charlotte Evans', '2026-12-12', 5, 'A story that stays with you', 'The way Markus Zusak uses Death as a narrator is unforgettable. The characters feel real, and the relationship between Liesel and books is beautifully developed.'],
    [2, 'Michael Turner', '2026-11-16', 5, 'Heartbreaking and beautifully written', 'A powerful look at friendship, kindness and the role stories can play during difficult times. Some passages are genuinely moving.'],
    [2, 'Grace Mitchell', '2026-10-05', 4, 'An emotional reading experience', 'The writing style took a little time to get used to, but once I settled into it, I found the story incredibly rewarding.'],

    [3, 'Amelia Foster', '2026-12-20', 5, 'The marsh becomes a character', 'The descriptions of the natural environment are outstanding. I could almost picture the marsh and understand why Kya felt so connected to it.'],
    [3, 'Ethan Parker', '2026-11-24', 4, 'Atmospheric and engaging', 'I enjoyed the combination of mystery and coming-of-age storytelling. The middle section was especially interesting, although the ending felt a little predictable.'],
    [3, 'Isabella Moore', '2026-10-09', 5, 'Could not put it down', 'The author builds the mystery gradually while giving the main character a convincing and emotional background. A very enjoyable read.'],
    [3, 'Lucas Bennett', '2026-09-11', 4, 'Great setting and storytelling', 'The natural descriptions are probably my favorite part. It is a slower story, but the atmosphere makes the experience worthwhile.'],

    // ==========================================
    // FICTION — MYSTERY & THRILLER
    // ==========================================

    [4, 'Mia Thompson', '2026-12-17', 5, 'That ending completely changed everything', 'The psychological tension is excellent. I kept trying to understand Alicia’s silence, and the final revelation made me reconsider several earlier scenes.'],
    [4, 'Noah Richardson', '2026-11-28', 4, 'A clever psychological thriller', 'The alternating perspectives kept me interested. A few details felt convenient, but the pacing and final twist made up for it.'],
    [4, 'Ava Collins', '2026-10-19', 5, 'Perfect for mystery lovers', 'A disturbing and engaging story with a strong central mystery. I enjoyed how the author slowly revealed information without giving everything away.'],
    [4, 'Oliver Hayes', '2026-09-07', 4, 'An entertaining weekend read', 'Fast-paced and easy to get through. I guessed part of the direction, but the final chapters were still satisfying.'],

    [5, 'Lily Morgan', '2026-12-15', 5, 'Unreliable narration at its best', 'The changing perspective between Nick and Amy is what makes this book so interesting. Every new detail makes you question what you thought you knew.'],
    [5, 'Benjamin Scott', '2026-11-20', 4, 'Dark, complicated and addictive', 'The characters are deliberately difficult to like, but that is part of the appeal. The writing is sharp and the tension builds effectively.'],
    [5, 'Ella Cooper', '2026-10-08', 5, 'A thriller worth discussing', 'I finished it quickly and immediately wanted to talk about the ending. The manipulation and conflicting versions of events make it stand out.'],

    [6, 'Henry Walker', '2026-12-11', 5, 'A masterclass in mystery writing', 'Agatha Christie creates a puzzle where every character matters. I loved going back through the clues after the truth was revealed.'],
    [6, 'Ruby Edwards', '2026-11-09', 5, 'Still brilliant after all these years', 'The isolated island setting creates an excellent sense of danger. The story is tightly structured and every chapter adds something important.'],
    [6, 'Jack Miller', '2026-10-02', 4, 'A classic that deserves its reputation', 'The atmosphere is fantastic, and the mystery is clever. Some language feels old-fashioned, but that did not take away from the experience.'],
    [6, 'Hannah Price', '2026-08-27', 5, 'I never saw the full picture coming', 'One of the most satisfying mystery plots I have read. The way the characters and clues connect is impressive.'],

    // ==========================================
    // FICTION — FANTASY
    // ==========================================

    [7, 'William Harris', '2026-12-19', 5, 'A timeless adventure', 'Bilbo is such a charming character. The journey is full of memorable encounters, and Tolkien makes the world feel much larger than the story itself.'],
    [7, 'Sophie Allen', '2026-11-22', 5, 'The perfect introduction to Middle-earth', 'I loved the balance between humor, danger and adventure. It is accessible enough for younger readers while still being enjoyable as an adult.'],
    [7, 'Leo Martin', '2026-10-13', 4, 'A little slow at first, then wonderful', 'The opening takes its time, but once the adventure begins, the book becomes difficult to put down. The world-building is excellent.'],
    [7, 'Chloe White', '2026-09-01', 5, 'Comfort reading at its finest', 'A warm and imaginative adventure. The characters and locations are memorable, and I already know I will read it again.'],

    [8, 'Nathan Reed', '2026-12-10', 5, 'Beautiful prose and fascinating world-building', 'Kvothe’s story is full of music, mystery and ambition. I especially enjoyed the descriptions of the University and the rules behind sympathy.'],
    [8, 'Victoria James', '2026-11-03', 4, 'A detailed and immersive fantasy', 'The writing is excellent, although the pace can be slow in places. The world feels carefully constructed, and I wanted to know more about its history.'],
    [8, 'Samuel Brooks', '2026-09-18', 5, 'A story told with real atmosphere', 'The narration makes the book feel personal. The music, the legends and the small details give the world a distinctive identity.'],

    [9, 'Alexander Young', '2026-12-14', 5, 'Political fantasy at its best', 'The competing families, shifting alliances and moral ambiguity make this story incredibly engaging. Nobody feels completely safe or predictable.'],
    [9, 'Madison Green', '2026-11-12', 4, 'Complex but rewarding', 'There are many characters and locations to keep track of, but the political conflicts make the effort worthwhile.'],
    [9, 'Ryan Foster', '2026-10-06', 5, 'A world full of consequences', 'I appreciate how decisions have real consequences in this story. The characters are complicated, and the tension is present even in quieter chapters.'],
    [9, 'Zoe Mitchell', '2026-08-16', 5, 'An unforgettable fantasy series opener', 'The scale of the world and the number of perspectives make this a fascinating read. I immediately wanted the next book.'],

    // ==========================================
    // FICTION — SCIENCE FICTION
    // ==========================================

    [10, 'David Morgan', '2026-12-21', 5, 'An extraordinary science-fiction epic', 'Arrakis feels like a real place with its own ecology, culture and political history. The relationship between power, religion and resources makes the story especially interesting.'],
    [10, 'Emma Richardson', '2026-11-25', 5, 'Much deeper than I expected', 'The world-building is incredible. I enjoyed the ecological ideas as much as the political conflict, although some terminology takes time to understand.'],
    [10, 'Christopher Lee', '2026-10-18', 4, 'A demanding but rewarding read', 'It is not the easiest science-fiction novel to begin, but the complexity is part of its appeal. The desert setting is unforgettable.'],
    [10, 'Natalie Brooks', '2026-09-09', 5, 'The atmosphere is unmatched', 'The Fremen culture and the importance of water are fascinating. Every part of Arrakis seems connected to the larger story.'],
    [10, 'Matthew Clark', '2026-08-04', 4, 'A classic worth taking your time with', 'The political ideas and detailed universe are impressive. I would recommend reading it slowly rather than rushing through it.'],

    [11, 'Peter Adams', '2026-12-16', 5, 'Science and humor in perfect balance', 'The technical problem-solving is genuinely entertaining. Mark Watney’s humor keeps the story light even when the situation becomes increasingly dangerous.'],
    [11, 'Sarah Lewis', '2026-11-19', 5, 'A brilliant survival story', 'I loved how each challenge is approached logically. The science makes the situation believable without making the book feel like a textbook.'],
    [11, 'Daniel Cooper', '2026-10-12', 4, 'Fast-paced and surprisingly funny', 'The technical explanations can be detailed, but the humor and constant progress make it an enjoyable read.'],

    [12, 'Olivia Turner', '2026-12-22', 5, 'A warning that still feels relevant', 'The surveillance, propaganda and manipulation in this novel are deeply unsettling. Orwell creates a world that makes you think about freedom and truth.'],
    [12, 'Andrew Mitchell', '2026-11-30', 5, 'Essential reading', 'A powerful examination of totalitarian control. The language is direct, but the ideas are complex and deserve careful attention.'],
    [12, 'Isabel Carter', '2026-10-20', 4, 'Disturbing and thought-provoking', 'It is not always an easy book to read emotionally, but its depiction of power and fear is incredibly effective.'],
    [12, 'Thomas Evans', '2026-09-13', 5, 'A book that makes you question everything', 'The atmosphere is oppressive in exactly the right way. The ideas about language and controlling information are particularly memorable.'],
    [12, 'Megan Scott', '2026-08-02', 5, 'Still relevant decades later', 'The story is frightening because so many of its themes remain recognizable. A classic that rewards rereading.'],

    // ==========================================
    // FICTION — ROMANCE
    // ==========================================

    [13, 'Lucy Bennett', '2026-12-13', 5, 'Witty, charming and surprisingly modern', 'Elizabeth is such a wonderful character. I loved the conversations, the social observations and the way the relationship develops gradually.'],
    [13, 'George Parker', '2026-11-17', 5, 'A classic with unforgettable characters', 'The humor is subtle, and the dialogue is excellent. It is easy to understand why this story has remained popular for so long.'],
    [13, 'Anna Wilson', '2026-10-04', 4, 'A lovely reading experience', 'The writing style requires a little adjustment, but the characters and social commentary are worth it.'],
    [13, 'Edward Moore', '2026-09-15', 5, 'More than a love story', 'I particularly enjoyed the themes of class, first impressions and personal growth. The characters feel surprisingly relatable.'],

    [14, 'Rachel Adams', '2026-12-09', 5, 'A moving story about lasting love', 'The emotional connection between the characters is the heart of the novel. It is sentimental, but I found the central relationship genuinely touching.'],
    [14, 'Joshua Hill', '2026-11-08', 4, 'Romantic and emotional', 'The story is straightforward and easy to follow. Some moments are predictable, but the emotional payoff works well.'],
    [14, 'Claire Martin', '2026-10-01', 5, 'A book for a quiet afternoon', 'I enjoyed the way the story explores memory and commitment over time. It is a gentle read with several emotional moments.'],

    [15, 'Abigail Brooks', '2026-12-23', 5, 'Emotional and difficult in the right ways', 'The story explores complicated relationships with more seriousness than I expected. Lily’s decisions and personal growth made a strong impression on me.'],
    [15, 'Ethan Mitchell', '2026-11-21', 4, 'A powerful but heavy read', 'Some scenes are emotionally difficult, but I appreciated that the story does not treat every relationship problem as simple.'],
    [15, 'Grace Walker', '2026-10-11', 5, 'A story that encourages reflection', 'I liked the focus on personal boundaries and difficult choices. It is an emotional novel that gives readers plenty to think about.'],
    [15, 'Liam Edwards', '2026-09-05', 4, 'Compelling and thought-provoking', 'The characters are not perfect, which makes their choices feel more human. The pacing kept me interested throughout.'],

    // ==========================================
    // FICTION — HISTORICAL FICTION
    // ==========================================

    [16, 'Farah Ahmed', '2026-12-24', 5, 'A story about friendship and redemption', 'The relationship between Amir and Hassan is unforgettable. The historical background gives the personal story even more emotional weight.'],
    [16, 'Daniel White', '2026-11-26', 5, 'One of the most moving books I have read', 'The themes of guilt, loyalty and forgiveness are handled with great care. Some chapters are heartbreaking, but they are important to the story.'],
    [16, 'Maya Thompson', '2026-10-17', 5, 'Powerful from beginning to end', 'The setting and historical changes feel closely connected to the characters’ lives. I finished it with a lot to think about.'],
    [16, 'Adam Foster', '2026-09-12', 4, 'Emotionally intense', 'A beautifully written novel, although there are moments that are difficult to get through. The character development is excellent.'],
    [16, 'Leah Morgan', '2026-08-08', 5, 'A book I will not forget', 'The story shows how childhood experiences can shape an entire life. The ending felt earned and deeply emotional.'],

    [17, 'Evelyn Carter', '2026-12-18', 5, 'Beautifully written and carefully structured', 'The alternating stories of Marie-Laure and Werner are fascinating. The descriptions of the city and the radio transmissions create a remarkable atmosphere.'],
    [17, 'Robert Hayes', '2026-11-14', 4, 'A quiet and powerful war novel', 'The writing is elegant and the characters are memorable. Some passages move slowly, but the novel rewards patience.'],
    [17, 'Sofia Turner', '2026-10-03', 5, 'A unique perspective on wartime life', 'I appreciated how the story focuses on ordinary people caught in extraordinary circumstances. The small details are especially moving.'],

    [18, 'Natalie Evans', '2026-12-07', 5, 'A thoughtful historical perspective', 'Ana’s desire for independence is what makes this story compelling. I enjoyed seeing the ancient world through the perspective of a woman challenging its expectations.'],
    [18, 'Charles Martin', '2026-11-02', 4, 'Interesting and reflective', 'The historical setting is engaging, and the central character is easy to sympathize with. The pace is slower than I expected, but the ideas are interesting.'],
    [18, 'Molly Reed', '2026-09-26', 5, 'A different kind of historical novel', 'The book explores identity, creativity and the restrictions placed on women in the ancient world. I found it both imaginative and moving.'],

    // ==========================================
    // FICTION — HORROR
    // ==========================================

    [19, 'Jason Miller', '2026-12-20', 5, 'A terrifying story with real depth', 'The contrast between childhood friendship and the horror in Derry makes the novel especially effective. The characters feel like people you have known for years.'],
    [19, 'Rebecca James', '2026-11-18', 4, 'Long, dark and immersive', 'It takes commitment to finish such a long book, but the town and its history are fascinating. Some sections could have been shorter.'],
    [19, 'Anthony Scott', '2026-10-07', 5, 'Stephen King at his most ambitious', 'The atmosphere is unsettling, and the way the past connects with the present is brilliant. It is much more than a simple monster story.'],
    [19, 'Laura Green', '2026-08-30', 5, 'The characters make the horror work', 'The friendships and memories are just as important as the frightening scenes. I cared about the characters, which made the danger feel real.'],

    [20, 'Patrick Wilson', '2026-12-11', 5, 'An unforgettable atmosphere', 'The isolated hotel is the perfect setting for this story. The gradual psychological deterioration is far more frightening than sudden scares.'],
    [20, 'Emily Scott', '2026-11-05', 5, 'Quietly terrifying', 'The tension builds so naturally that even ordinary scenes become uncomfortable. I especially enjoyed the psychological side of the horror.'],
    [20, 'Ryan Mitchell', '2026-09-22', 4, 'A classic psychological horror novel', 'The atmosphere and character development are excellent. A few sections are slower, but the overall experience is memorable.'],

    [21, 'Victoria Adams', '2026-12-08', 5, 'The Gothic atmosphere is excellent', 'The diary format makes the events feel personal and immediate. Dracula remains an intimidating character even when he is not directly present.'],
    [21, 'Henry Cooper', '2026-11-01', 4, 'A fascinating literary classic', 'The language is more formal than modern horror, but the atmosphere and suspense are still effective.'],
    [21, 'Alice Moore', '2026-09-19', 5, 'A timeless vampire story', 'I enjoyed the Victorian setting and the gradual gathering of information through letters and journals. A very distinctive reading experience.'],

    // ==========================================
    // FICTION — ADVENTURE
    // ==========================================

    [22, 'Jack Thompson', '2026-12-06', 5, 'A classic pirate adventure', 'The treasure map, the voyage and the complicated characters make this an exciting adventure. Long John Silver is especially memorable.'],
    [22, 'Oliver Brooks', '2026-10-29', 4, 'A fun and timeless adventure', 'The story moves quickly and has plenty of memorable moments. Some expressions feel dated, but the adventure remains entertaining.'],
    [22, 'Charlotte Hill', '2026-09-14', 5, 'Perfect for adventure lovers', 'A wonderful mix of mystery, danger and discovery. I can see why this book has inspired so many later adventure stories.'],

    [23, 'Sophia Parker', '2026-12-16', 5, 'A remarkable story of survival', 'The lifeboat setting creates constant tension, while the relationship between Pi and the tiger is fascinating. The philosophical questions stayed with me.'],
    [23, 'Daniel Reed', '2026-11-10', 4, 'Imaginative and thought-provoking', 'The story is unusual and often beautiful. I particularly enjoyed the questions about faith, truth and how people make sense of difficult experiences.'],
    [23, 'Isabella Turner', '2026-09-28', 5, 'More than an adventure story', 'The ocean descriptions are vivid, and the central journey is both physical and emotional. The ending gives the reader plenty to consider.'],

    [24, 'Matthew Adams', '2026-12-04', 5, 'A wonderful journey into the unknown', 'Jules Verne’s imagination is impressive. The underground landscapes and scientific curiosity make this adventure feel genuinely exciting.'],
    [24, 'Lily Foster', '2026-10-22', 4, 'An entertaining science adventure', 'Some scientific ideas are outdated, but that is part of the historical interest. The journey itself is imaginative and enjoyable.'],
    [24, 'Noah Bennett', '2026-09-06', 5, 'A classic that still sparks curiosity', 'I enjoyed the combination of exploration, geology and adventure. It made me want to learn more about the history of scientific discovery.'],

    // ==========================================
    // NON-FICTION — PSYCHOLOGY
    // ==========================================

    [25, 'Andrew Carter', '2026-12-22', 5, 'A new way to understand everyday thinking', 'The distinction between fast and slow thinking helped me recognize several mistakes in my own decision-making. The examples are memorable and practical.'],
    [25, 'Sarah Mitchell', '2026-11-27', 4, 'Insightful but requires concentration', 'There is a lot of research and detail here, so it is not a quick read. However, the explanations of cognitive biases are extremely valuable.'],
    [25, 'David Turner', '2026-10-15', 5, 'Worth reading more than once', 'I found myself highlighting many passages. The book changed how I think about intuition, confidence and the limits of personal judgment.'],
    [25, 'Emma Brooks', '2026-09-02', 4, 'A serious introduction to cognitive biases', 'Some chapters are dense, but the central framework is useful. I would recommend taking notes rather than trying to finish it quickly.'],
    [25, 'Michael Reed', '2026-08-12', 5, 'Excellent research and examples', 'The everyday examples make complex psychological concepts easier to understand. It is one of the more intellectually rewarding books I have read.'],

    [26, 'Hannah Wilson', '2026-12-05', 5, 'Human stories that teach you about the brain', 'The case studies are fascinating and show how complex the relationship between the brain and identity can be. Oliver Sacks writes with empathy and clarity.'],
    [26, 'Peter Mitchell', '2026-10-30', 4, 'Unusual and educational', 'Each case is interesting in its own way. I would have liked a little more explanation of some neurological concepts, but the book is still excellent.'],
    [26, 'Grace Evans', '2026-09-17', 5, 'Science presented through real lives', 'The human side of the case studies is what makes this book special. It encourages you to look beyond a diagnosis and understand the individual.'],

    [27, 'Christopher Adams', '2026-12-03', 5, 'A practical look at persuasion', 'The principles of reciprocity, social proof and authority are explained through memorable examples. I now notice these techniques in everyday situations.'],
    [27, 'Megan Carter', '2026-10-26', 4, 'Useful for understanding influence', 'The research is interesting and the examples are easy to remember. Some sections feel repetitive, but the core ideas are valuable.'],
    [27, 'Thomas Brooks', '2026-09-10', 5, 'A book that changes how you see marketing', 'I found the discussion of social proof particularly useful. It helped me understand why certain messages and offers are so effective.'],
    [27, 'Rachel Scott', '2026-08-01', 4, 'A strong foundation in behavioral psychology', 'The book is accessible without being superficial. It is useful for anyone interested in communication, sales or decision-making.'],

    // ==========================================
    // NON-FICTION — SELF-HELP
    // ==========================================

    [28, 'James Bennett', '2026-12-25', 5, 'Small changes that actually make sense', 'The focus on systems rather than motivation is what makes this book useful. I started applying the habit-stacking ideas to my daily routine.'],
    [28, 'Olivia Carter', '2026-12-01', 5, 'Practical and easy to apply', 'Unlike many self-help books, this one gives you a clear framework. The examples make the ideas easier to translate into everyday behavior.'],
    [28, 'William Moore', '2026-11-11', 4, 'A useful guide to building consistency', 'Some ideas are familiar, but the way they are organized makes the book valuable. I particularly liked the section about making good habits easier.'],
    [28, 'Sophie Walker', '2026-10-23', 5, 'One of the most useful books on habits', 'The environment design concept changed how I organize my workspace and daily routines. It is practical without promising overnight transformation.'],
    [28, 'Daniel Hayes', '2026-09-16', 5, 'A book I keep returning to', 'The examples are clear, and the four laws of behavior change provide a simple way to evaluate my habits. Definitely worth revisiting.'],
    [28, 'Ella Morgan', '2026-08-19', 4, 'Good ideas presented clearly', 'It is not a magic solution, but it offers a realistic approach to gradual improvement. I found the practical exercises especially helpful.'],

    [29, 'Matthew Wilson', '2026-12-09', 5, 'A framework for personal effectiveness', 'The distinction between being proactive and simply reacting to circumstances is particularly useful. The principles apply to work and personal relationships.'],
    [29, 'Rebecca Turner', '2026-11-06', 4, 'Thoughtful and structured', 'Some examples feel dated, but the underlying principles remain valuable. I liked the emphasis on long-term priorities rather than short-term productivity.'],
    [29, 'Alexander Reed', '2026-09-25', 5, 'More than a productivity book', 'The sections on understanding others and creating mutually beneficial relationships were especially useful. It encourages a broader view of effectiveness.'],

    [30, 'Mia Foster', '2026-12-02', 5, 'A different perspective on attention', 'The book encouraged me to notice how much time I spend thinking about the past or worrying about the future. Some ideas require reflection, but I found them valuable.'],
    [30, 'Lucas Carter', '2026-10-21', 4, 'Interesting ideas about the present moment', 'The central message is simple, but the explanations can be abstract. I enjoyed reading it slowly and thinking about each chapter.'],
    [30, 'Ava Reed', '2026-09-08', 5, 'A calm and reflective read', 'I appreciated the emphasis on awareness rather than constantly trying to control every thought. It is a book I would revisit during stressful periods.'],

    // ==========================================
    // NON-FICTION — PHILOSOPHY
    // ==========================================

    [31, 'Ethan Walker', '2026-12-23', 5, 'A practical guide to inner discipline', 'Marcus Aurelius writes about self-control, perspective and accepting what cannot be changed. The reflections are short enough to revisit regularly.'],
    [31, 'Charlotte Reed', '2026-11-15', 5, 'Thoughtful lessons for everyday life', 'I enjoy reading a few passages each morning. The ideas are simple in wording but surprisingly deep when applied to real situations.'],
    [31, 'Noah Thompson', '2026-10-10', 4, 'Not a traditional philosophy textbook', 'The personal and fragmented nature of the writing takes some adjustment. However, that is also what makes the book feel intimate and authentic.'],
    [31, 'Amelia Brooks', '2026-09-04', 5, 'A book to keep close', 'The reminders about ego, patience and responsibility are timeless. It is not about avoiding difficulties but learning how to respond to them.'],
    [31, 'Henry Scott', '2026-08-14', 5, 'Simple reflections with lasting value', 'I found the Stoic perspective especially useful when dealing with uncertainty. The book offers perspective rather than easy answers.'],

    [32, 'Oliver Turner', '2026-12-06', 5, 'A foundational work of political philosophy', 'The dialogue about justice and the ideal state is fascinating. I especially enjoyed the allegory of the cave and its implications for knowledge.'],
    [32, 'Isabella Hayes', '2026-10-28', 4, 'Challenging but intellectually rewarding', 'Some arguments require background knowledge, but the central questions remain interesting. Reading it alongside notes helped me understand the structure.'],
    [32, 'James Morgan', '2026-09-13', 5, 'A classic worth studying carefully', 'The book raises questions about education, justice and political authority that are still relevant. It is best read slowly.'],

    [33, 'Daniel Parker', '2026-12-01', 5, 'A challenging critique of traditional morality', 'Nietzsche questions assumptions that many readers take for granted. I appreciated the direct style, although some passages deserve a second reading.'],
    [33, 'Sophia Evans', '2026-10-18', 4, 'Dense but rewarding philosophy', 'This is not an easy introduction to Nietzsche, but the ideas about truth, values and intellectual independence are fascinating.'],
    [33, 'Michael Bennett', '2026-09-07', 5, 'Thought-provoking from the first chapter', 'The book challenges comfortable beliefs and encourages independent thinking. I would recommend reading it with a notebook nearby.'],

    // ==========================================
    // NON-FICTION — HISTORY
    // ==========================================

    [34, 'Benjamin Carter', '2026-12-24', 5, 'A fascinating overview of human history', 'Harari connects biology, culture and economics in a way that makes large historical developments easier to think about. The scope is impressive.'],
    [34, 'Emily Walker', '2026-11-29', 4, 'Engaging and ambitious', 'The writing is accessible and the broad narrative is interesting. Some arguments are simplified, so I would treat it as a starting point rather than a final authority.'],
    [34, 'Jacob Mitchell', '2026-10-16', 5, 'Makes you question familiar assumptions', 'The chapters about shared beliefs and imagined social structures were particularly interesting. It connects history to everyday life in unexpected ways.'],
    [34, 'Grace Thompson', '2026-09-20', 5, 'A great starting point for big questions', 'I enjoyed the wide historical perspective and the way the author connects different periods. It inspired me to explore several topics in more depth.'],
    [34, 'Samuel Evans', '2026-08-11', 4, 'A very readable history overview', 'It covers an enormous amount of material in a relatively accessible way. Some claims deserve further reading, but the book is engaging.'],

    [35, 'David Scott', '2026-12-10', 5, 'A different way to understand civilization', 'The focus on geography and environmental conditions provides an interesting alternative to explanations based only on individuals or cultures.'],
    [35, 'Anna Mitchell', '2026-11-04', 4, 'Ambitious and informative', 'The comparisons between continents are fascinating. I would have liked more discussion of some regional details, but the central argument is compelling.'],
    [35, 'Robert Turner', '2026-09-23', 5, 'Excellent interdisciplinary history', 'The book connects geography, biology and historical development in a way that encourages broader thinking. It is detailed but worth the effort.'],

    [36, 'Hannah Carter', '2026-12-19', 5, 'A deeply personal historical document', 'Anne’s observations reveal a remarkable personality and an extraordinary ability to reflect despite her circumstances. The diary makes history feel very human.'],
    [36, 'Thomas Reed', '2026-11-13', 5, 'Important and moving', 'The ordinary details of daily life are what make the diary so powerful. It gives a personal perspective on a period that should never be forgotten.'],
    [36, 'Molly Bennett', '2026-10-02', 4, 'A difficult but necessary read', 'The historical context is heartbreaking, but Anne’s voice is full of curiosity and hope. I believe this is an important book for younger readers too.'],
    [36, 'Peter Evans', '2026-08-26', 5, 'A voice that deserves to be remembered', 'The diary combines everyday teenage thoughts with the reality of an extraordinary situation. It is both intimate and historically significant.'],

    // ==========================================
    // NON-FICTION — BIOGRAPHY & MEMOIR
    // ==========================================

    [37, 'Rachel Wilson', '2026-12-15', 5, 'A powerful story of education and independence', 'Tara’s journey shows how education can change a person’s understanding of themselves and their family. The writing is honest and compelling.'],
    [37, 'Andrew Brooks', '2026-11-07', 5, 'Honest and unforgettable', 'The conflict between family loyalty and personal growth is explored with remarkable honesty. I found the story both inspiring and difficult.'],
    [37, 'Claire Thompson', '2026-09-29', 4, 'A remarkable personal journey', 'The book is emotionally intense, but the author’s reflections make it more than a simple story of overcoming obstacles.'],
    [37, 'Joshua Carter', '2026-08-17', 5, 'One of the strongest memoirs I have read', 'The contrast between the world Tara grew up in and the world she discovered through education is fascinating.'],

    [38, 'Victoria Moore', '2026-12-08', 5, 'Warm, honest and inspiring', 'Michelle Obama shares personal experiences with a strong sense of reflection. I particularly enjoyed the chapters about her childhood and professional identity.'],
    [38, 'Daniel James', '2026-11-01', 4, 'An engaging personal account', 'The book provides interesting insight into life in public service while keeping the focus on personal experiences and family.'],
    [38, 'Sophie Adams', '2026-09-18', 5, 'A thoughtful and personal memoir', 'The discussions about confidence, expectations and finding your own voice were the most memorable parts for me.'],

    [39, 'Michael Thompson', '2026-12-13', 5, 'An extraordinary life and struggle', 'Mandela’s account gives important context to the long struggle against apartheid. The personal details make the historical events even more meaningful.'],
    [39, 'Ella Wilson', '2026-10-31', 5, 'A remarkable lesson in resilience', 'The book is detailed and sometimes difficult, but it offers a valuable perspective on sacrifice, leadership and political change.'],
    [39, 'Nathan Moore', '2026-09-12', 4, 'An important historical memoir', 'I appreciated the depth of the account. It is a long read, but the historical and personal perspectives make it worthwhile.'],

    // ==========================================
    // NON-FICTION — SCIENCE
    // ==========================================

    [40, 'William Carter', '2026-12-21', 5, 'Big scientific questions explained clearly', 'Hawking introduces difficult ideas about time, black holes and the universe without assuming the reader has a physics background. Some sections need a second read.'],
    [40, 'Mia Wilson', '2026-11-18', 5, 'A fascinating journey through physics', 'I enjoyed the way the book connects scientific theories to fundamental questions about the universe. It made me curious to learn more about cosmology.'],
    [40, 'Christopher Evans', '2026-10-05', 4, 'Accessible but intellectually demanding', 'The explanations are impressive, although some concepts remain challenging. It is a great introduction for curious readers.'],
    [40, 'Lucy Parker', '2026-08-28', 5, 'Science that inspires curiosity', 'The chapters about the origin and possible future of the universe were especially interesting. A classic popular science book.'],

    [41, 'James Turner', '2026-12-07', 5, 'A fascinating perspective on evolution', 'The gene-centered perspective is challenging but illuminating. Dawkins explains complex evolutionary ideas through a framework that is easy to remember.'],
    [41, 'Olivia Mitchell', '2026-10-25', 4, 'Detailed and thought-provoking', 'Some sections are technical, but the central ideas are presented clearly. I enjoyed how the book challenges common ways of thinking about evolution.'],
    [41, 'Matthew Reed', '2026-09-14', 5, 'An influential work of science writing', 'The explanations of natural selection are excellent. It is a book that rewards careful reading and encourages further exploration.'],

    [42, 'Sophie Carter', '2026-12-17', 5, 'A beautiful connection between science and wonder', 'Sagan makes astronomy feel personal and meaningful. The book connects scientific discovery with questions about humanity and our place in the cosmos.'],
    [42, 'Daniel Morgan', '2026-11-12', 5, 'An inspiring scientific journey', 'The historical perspective on scientific discovery is just as interesting as the astronomy itself. The writing is engaging and thoughtful.'],
    [42, 'Grace Parker', '2026-10-01', 4, 'A classic worth reading slowly', 'Some scientific details have aged, but the sense of curiosity and wonder remains powerful. I especially enjoyed the broader philosophical perspective.'],
    [42, 'Ethan James', '2026-08-20', 5, 'One of my favorite science books', 'The scale of the universe is presented in a way that makes you appreciate how much there is still to discover.'],

    // ==========================================
    // NON-FICTION — BUSINESS & ECONOMICS
    // ==========================================

    [43, 'Ryan Carter', '2026-12-20', 5, 'An interesting introduction to financial thinking', 'The contrast between assets and liabilities encouraged me to rethink how I approach personal finance. I would recommend reading it critically and exploring the concepts further.'],
    [43, 'Megan Wilson', '2026-11-16', 4, 'Motivating but not a complete finance guide', 'The book introduces useful ways to think about money, although some examples are simplified. It is a good starting point for financial education.'],
    [43, 'Adam Mitchell', '2026-10-08', 5, 'Changed the way I think about money', 'I found the emphasis on financial literacy and long-term thinking valuable. It encouraged me to learn more about budgeting and investing.'],
    [43, 'Chloe Reed', '2026-09-03', 4, 'An accessible introduction', 'Easy to read and full of memorable ideas. Some claims should be considered in context, but the main message is useful.'],

    [44, 'Nathan Wilson', '2026-12-12', 5, 'A practical approach to building products', 'The build-measure-learn cycle is explained clearly. I especially liked the emphasis on testing assumptions before spending too much time developing a product.'],
    [44, 'Emma Parker', '2026-11-05', 4, 'Useful for early-stage founders', 'Some examples reflect the startup environment of the time, but the principles of experimentation and customer feedback are still relevant.'],
    [44, 'Lucas Thompson', '2026-09-21', 5, 'A mindset shift for product development', 'The idea of validated learning changed how I think about launching new features. A valuable read for anyone building a product.'],

    [45, 'Alexander Carter', '2026-12-14', 5, 'A thought-provoking book for entrepreneurs', 'The distinction between creating something new and simply copying existing solutions is central to the book. I found the discussions about innovation particularly interesting.'],
    [45, 'Isabella Wilson', '2026-11-09', 4, 'Strong ideas, worth questioning', 'The book contains memorable perspectives on competition and startups. I do not agree with every argument, but it certainly encourages independent thinking.'],
    [45, 'Thomas Parker', '2026-09-30', 5, 'A different perspective on building companies', 'The questions about technology, monopolies and long-term vision are useful for anyone interested in entrepreneurship.'],

    // ==========================================
    // NON-FICTION — POLITICS & SOCIETY
    // ==========================================

    [46, 'Edward Carter', '2026-12-02', 5, 'A classic study of political power', 'Machiavelli examines leadership without relying on idealized assumptions. The historical context is important, but many of the questions remain relevant.'],
    [46, 'Sophia Mitchell', '2026-10-24', 4, 'Short but intellectually dense', 'The book is relatively brief, yet it raises complicated questions about political decisions and leadership. I recommend reading an annotated edition.'],
    [46, 'Benjamin Wilson', '2026-09-11', 5, 'An essential political philosophy text', 'The distinction between moral ideals and political realities is what makes this work so interesting. It deserves more than a quick read.'],

    [47, 'Daniel Carter', '2026-12-18', 5, 'A demanding but important political study', 'Arendt examines the historical conditions behind totalitarian movements with impressive depth. This is a serious work that rewards patient reading.'],
    [47, 'Martha Evans', '2026-11-02', 4, 'Complex and historically rich', 'The analysis is detailed and sometimes difficult to follow, but the historical connections are valuable. I would recommend taking notes while reading.'],
    [47, 'Oliver Parker', '2026-09-19', 5, 'A major work of political thought', 'The discussions of ideology, propaganda and political structures are especially important. It provides a framework for thinking about modern history.'],

    [48, 'Emily Brooks', '2026-12-11', 5, 'A refreshing look at global data', 'The examples challenge many assumptions about poverty, health and development. I appreciated the emphasis on checking facts instead of relying on dramatic impressions.'],
    [48, 'James Foster', '2026-11-07', 4, 'Useful lessons in critical thinking', 'The framework is clear and practical. Some examples could use updating, but the central message about understanding data remains valuable.'],
    [48, 'Mia Thompson', '2026-09-24', 5, 'A book that improves your perspective', 'I enjoyed how the authors use statistics to challenge common misconceptions. It is an accessible introduction to thinking more carefully about global issues.'],

    // ==========================================
    // EDUCATION — LANGUAGE LEARNING
    // ==========================================

    [49, 'Laura Wilson', '2026-12-22', 5, 'The most useful grammar reference I own', 'The unit-by-unit structure makes it easy to study independently. The explanations are concise, and the exercises help reinforce each grammar point.'],
    [49, 'Michael Parker', '2026-11-19', 5, 'Excellent for self-study', 'I like being able to focus on one grammar topic at a time. The examples are clear, and the answer key makes independent practice practical.'],
    [49, 'Anna Carter', '2026-10-12', 4, 'A reliable grammar resource', 'The book is very well organized. It is especially useful for intermediate learners, although beginners may need additional explanations.'],
    [49, 'David Evans', '2026-09-06', 5, 'A book I use regularly', 'The explanations are straightforward, and the exercises cover common mistakes. It works well alongside regular reading and listening practice.'],
    [49, 'Rachel Moore', '2026-08-15', 5, 'Great structure and practical exercises', 'The short lessons make grammar study less overwhelming. I have found it useful for reviewing topics I thought I already knew.'],

    [50, 'Daniel Wilson', '2026-12-05', 5, 'A systematic way to improve vocabulary', 'The thematic lessons and word-building exercises make vocabulary learning more organized. I especially liked learning how words are connected.'],
    [50, 'Chloe Parker', '2026-10-27', 4, 'Useful but requires consistent practice', 'The exercises are effective, but the results depend on revisiting the vocabulary regularly. I would recommend keeping a separate notebook.'],
    [50, 'Ethan Carter', '2026-09-16', 5, 'A classic vocabulary resource', 'The book helped me pay more attention to word roots and meaning. It is more engaging than simply memorizing word lists.'],

    [51, 'Grace Wilson', '2026-12-01', 5, 'A compact guide to better writing', 'The advice about clarity, unnecessary words and sentence structure is surprisingly useful. I keep returning to it when editing my own writing.'],
    [51, 'Noah Parker', '2026-10-19', 4, 'Short and practical', 'It is a small book with many useful reminders. Some conventions are specific to formal American English, so context matters.'],
    [51, 'Victoria Carter', '2026-09-02', 5, 'An excellent writing reference', 'The emphasis on clear communication is what I appreciate most. It is not a comprehensive grammar textbook, but it is a valuable companion.'],

    // ==========================================
    // EDUCATION — COMPUTER SCIENCE
    // ==========================================

    [52, 'Amir Johnson', '2026-12-26', 5, 'A valuable lesson in writing maintainable code', 'The focus on meaningful names, small functions and clear responsibilities changed how I review my own code. Some examples are dated, but the principles remain useful.'],
    [52, 'Daniel Brooks', '2026-12-04', 5, 'Essential reading for software developers', 'I found the chapters about functions and code organization particularly helpful. It encourages you to think about readability as part of software quality.'],
    [52, 'Sophia Turner', '2026-11-10', 4, 'Great principles, some dated examples', 'The examples use older technologies, but the underlying lessons about maintainability and responsibility are still relevant.'],
    [52, 'Michael Carter', '2026-10-03', 5, 'A book I wish I had read earlier', 'It helped me understand why code that works is not necessarily code that is easy to maintain. The naming discussions are especially valuable.'],
    [52, 'Ethan Wilson', '2026-09-08', 5, 'Practical lessons for everyday programming', 'The book gives you a vocabulary for discussing code quality and makes you more intentional about design decisions.'],
    [52, 'Olivia Reed', '2026-08-18', 4, 'Challenging but worth studying', 'I would not follow every example blindly, but the principles are useful. It is best read alongside real projects and code reviews.'],

    [53, 'James Carter', '2026-12-17', 5, 'A developer mindset, not just a coding guide', 'The advice about responsibility, automation and continuous learning is still relevant. I particularly enjoyed the practical tips that apply across languages.'],
    [53, 'Mia Bennett', '2026-11-13', 5, 'Useful throughout a programming career', 'The book encourages developers to think beyond syntax and consider the quality of their overall workflow. Several ideas are worth revisiting.'],
    [53, 'Ryan Parker', '2026-10-06', 4, 'Practical and broad in scope', 'Some examples reflect an older development environment, but most of the advice is independent of specific tools and technologies.'],
    [53, 'Charlotte Moore', '2026-09-01', 5, 'A great companion for serious developers', 'I liked the emphasis on curiosity, adaptability and taking ownership of your work. It is a book about professional habits as much as code.'],

    [54, 'Oliver Carter', '2026-12-20', 5, 'A thorough introduction to JavaScript', 'The explanations go beyond basic syntax and help you understand how JavaScript works. I especially appreciated the chapters on functions and asynchronous programming.'],
    [54, 'Emma Wilson', '2026-11-22', 4, 'Excellent explanations, sometimes challenging', 'This book requires active practice, but the examples are valuable. It helped me understand concepts that I previously used without fully understanding.'],
    [54, 'Lucas Parker', '2026-10-14', 5, 'A great resource for learning the language properly', 'The progression from fundamentals to browser programming is well organized. I would recommend typing and experimenting with every example.'],
    [54, 'Sophie Carter', '2026-09-05', 4, 'Best used alongside coding practice', 'The explanations are detailed and the exercises are useful. It is not a quick reference, but it is a strong learning resource.'],

    // ==========================================
    // EDUCATION — MATHEMATICS
    // ==========================================

    [55, 'Nathan Wilson', '2026-12-08', 5, 'Excellent for developing mathematical thinking', 'The problems encourage you to look for patterns and build logical solutions rather than simply apply formulas. It is challenging in a productive way.'],
    [55, 'Isabella Brooks', '2026-10-30', 4, 'A demanding problem-solving resource', 'Some exercises are quite difficult, but that is part of the value. I would recommend working through the problems patiently instead of rushing.'],
    [55, 'David Parker', '2026-09-17', 5, 'More than a standard math textbook', 'The emphasis on reasoning and creative approaches makes this book different from routine exercise collections. It is excellent for motivated learners.'],

    [56, 'Emily Carter', '2026-12-03', 5, 'Mathematics in everyday decisions', 'The author explains how mathematical reasoning appears in politics, medicine and daily life. The examples make abstract ideas surprisingly relatable.'],
    [56, 'Thomas Wilson', '2026-10-20', 4, 'An accessible look at mathematical thinking', 'Some chapters are more technical than others, but the overall message is clear: mathematics can help us reason more carefully about the world.'],
    [56, 'Megan Parker', '2026-09-09', 5, 'A fascinating popular mathematics book', 'I enjoyed the way the author uses real-world examples to explain probability and statistical reasoning. It made me more skeptical of misleading numbers.'],

    [57, 'Alexander Moore', '2026-12-02', 5, 'An enjoyable journey through mathematics', 'The historical perspective makes mathematical discoveries feel connected rather than isolated. I especially liked learning about the people behind the ideas.'],
    [57, 'Grace Carter', '2026-10-15', 4, 'Interesting historical coverage', 'The book is informative and well structured, although some sections move quickly through complex developments. Still a good introduction.'],
    [57, 'Benjamin Reed', '2026-09-03', 5, 'A good mix of history and mathematical ideas', 'I appreciated the way the book connects major discoveries to the problems mathematicians were trying to solve.'],

    // ==========================================
    // EDUCATION — ACADEMIC & REFERENCE
    // ==========================================

    [58, 'Olivia Parker', '2026-12-07', 5, 'A comprehensive editorial reference', 'The guidance on citations, punctuation and manuscript preparation is extremely detailed. It is especially useful when working on formal academic documents.'],
    [58, 'Daniel Evans', '2026-10-28', 4, 'Thorough but not a casual read', 'This is a reference manual rather than a book to read from beginning to end. The organization makes it easier to find specific editorial rules.'],
    [58, 'Mia Wilson', '2026-09-12', 5, 'A reliable reference for serious writing', 'I use it when checking formatting and editorial conventions. The depth is impressive, although a digital search is sometimes more convenient.'],

    // ==========================================
    // CHILDREN & YOUNG ADULT
    // ==========================================

    [59, 'Lily Carter', '2026-12-14', 5, 'A wonderful introduction to magical adventures', 'The world is imaginative and full of memorable characters. It is easy to understand why so many readers become attached to this series.'],
    [59, 'Henry Wilson', '2026-11-06', 5, 'A story that grows with its readers', 'The adventure is entertaining, but the themes of friendship and courage are what make it memorable. A great book for younger readers.'],
    [59, 'Sophia Parker', '2026-09-25', 4, 'A charming fantasy beginning', 'The story is engaging and accessible. Some parts are predictable, but the characters make it enjoyable.'],

    [60, 'Ethan Moore', '2026-12-09', 5, 'A delightful story about friendship', 'The illustrations and gentle storytelling make this a lovely book to share with children. The message is simple without feeling forced.'],
    [60, 'Emma Reed', '2026-10-22', 5, 'Beautifully presented and meaningful', 'The story encourages kindness and empathy. I particularly liked how the visual details support the emotional parts of the narrative.'],
    [60, 'Noah Carter', '2026-09-08', 4, 'A sweet and thoughtful read', 'A lovely short story with an important message. It works especially well when reading together with younger children.'],

    [61, 'Charlotte Parker', '2026-12-06', 5, 'A magical story for young readers', 'The characters are memorable, and the world feels full of possibility. It is a fun introduction to fantasy and adventure.'],
    [61, 'Oliver Wilson', '2026-10-17', 4, 'Enjoyable and imaginative', 'The story moves at a good pace and keeps younger readers interested. I would have liked a little more character development, but it is still a good read.'],
    [61, 'Grace Carter', '2026-09-01', 5, 'A great book to read together', 'The imaginative setting and positive themes make it an enjoyable choice for family reading.'],

    [62, 'Megan Brooks', '2026-12-10', 5, 'A beautiful lesson about curiosity', 'The story encourages children to explore the world and ask questions. The illustrations add a lot to the reading experience.'],
    [62, 'James Reed', '2026-10-25', 4, 'Simple but meaningful', 'The message is easy for children to understand, and the story creates a good opportunity for discussion afterward.'],
    [62, 'Anna Wilson', '2026-09-14', 5, 'A lovely educational story', 'I liked how the book combines storytelling with a positive message about learning and discovery.'],

    [63, 'Daniel Carter', '2026-12-04', 5, 'A fun introduction to adventure and discovery', 'The story encourages imagination and curiosity. It is entertaining without becoming too complicated for younger readers.'],
    [63, 'Emily Parker', '2026-10-18', 4, 'Good for young fantasy readers', 'The characters are enjoyable, and the story has a nice sense of adventure. A few parts move quickly, but it holds attention well.'],
    [63, 'Lucas Wilson', '2026-09-07', 5, 'A charming book for children', 'A positive and imaginative story that works well as a bedtime read. The message about courage is presented naturally.'],

    [64, 'Sophie Reed', '2026-12-12', 5, 'A fun and imaginative adventure', 'The magical setting and friendly characters make this an enjoyable read for children. It has enough excitement to keep young readers interested.'],
    [64, 'Matthew Carter', '2026-10-29', 4, 'A pleasant family read', 'The story is simple and accessible, with a nice message about teamwork. It works well for reading together.'],
    [64, 'Isabella Moore', '2026-09-18', 5, 'A lovely addition to a children’s bookshelf', 'The book is engaging and easy to follow. I especially liked the way it encourages imagination and friendship.'],

    [65, 'Molly Carter', '2026-12-01', 5, 'A wonderful story about growing up', 'The characters face challenges that younger readers can understand, and the story handles friendship and confidence in a thoughtful way.'],
    [65, 'Ethan Reed', '2026-10-16', 4, 'Relatable and enjoyable', 'The story is engaging and has a positive message. Some moments are predictable, but the characters make it worth reading.'],
    [65, 'Ava Wilson', '2026-09-04', 5, 'A great book for young readers', 'I liked the balance between humor and meaningful lessons. It is a good choice for children who are beginning to enjoy longer stories.'],

    [66, 'Benjamin Parker', '2026-12-13', 5, 'A classic adventure full of imagination', 'The story is exciting and the characters are memorable. It is a wonderful way to introduce children to classic adventure literature.'],
    [66, 'Lucy Carter', '2026-10-31', 4, 'A fun and accessible classic', 'Some language feels old-fashioned, but the adventure remains entertaining. The central themes are easy for younger readers to appreciate.'],
    [66, 'Ryan Wilson', '2026-09-20', 5, 'A story worth sharing with the next generation', 'The sense of discovery and courage makes this a memorable read. I enjoyed revisiting it as an adult.'],

    [67, 'Amelia Parker', '2026-12-05', 5, 'A thoughtful story about belonging', 'The characters and their relationships make this story meaningful. I liked the way it explores identity and finding a place where you feel understood.'],
    [67, 'Jacob Reed', '2026-10-23', 4, 'Emotional and relatable', 'The themes are strong and the characters are easy to connect with. Some parts are slower, but the overall message is worthwhile.'],
    [67, 'Chloe Carter', '2026-09-11', 5, 'A memorable coming-of-age story', 'I appreciated the focus on friendship and personal growth. It is a good book for readers who enjoy stories with emotional depth.'],

    [68, 'William Parker', '2026-12-16', 5, 'An engaging story with a strong message', 'The book combines an interesting plot with themes of courage and responsibility. It is accessible while still giving readers something to think about.'],
    [68, 'Grace Reed', '2026-10-27', 4, 'A good read for young audiences', 'The story is easy to follow and the characters are likable. I would recommend it to readers who enjoy realistic adventures.'],
    [68, 'Nathan Carter', '2026-09-13', 5, 'Enjoyable from beginning to end', 'The pacing is good, and the central message about making thoughtful choices is handled well.'],

    [69, 'Isabella Parker', '2026-12-19', 5, 'Honest and deeply relatable', 'Charlie’s letters offer a personal look at friendship, loneliness and growing up. The writing feels intimate, and several passages stayed with me.'],
    [69, 'Daniel Reed', '2026-11-12', 4, 'A thoughtful coming-of-age novel', 'The book handles difficult emotions with sensitivity. Some scenes are heavy, but the characters and themes make it worthwhile.'],
    [69, 'Mia Carter', '2026-10-04', 5, 'A story that makes you feel understood', 'I enjoyed the letter format and the way Charlie gradually makes sense of his experiences. It is emotional without feeling artificial.'],
    [69, 'Oliver Parker', '2026-08-23', 5, 'More meaningful than I expected', 'The discussions of friendship and identity are particularly strong. It is a book that may resonate differently at different stages of life.'],

    // ==========================================
    // CHILDREN — EDUCATIONAL BOOKS
    // ==========================================

    [70, 'Emma Mitchell', '2026-12-11', 5, 'Science explained through wonderful illustrations', 'The diagrams make complicated mechanisms easier to understand. I especially liked how everyday machines are connected to the scientific principles behind them.'],
    [70, 'James Wilson', '2026-10-30', 5, 'A fascinating book for curious minds', 'The illustrations are detailed and engaging. It is the kind of book that encourages children to keep asking how things work.'],
    [70, 'Sophie Carter', '2026-09-16', 4, 'Informative and visually impressive', 'Some explanations are quite detailed for younger readers, but the diagrams help a lot. A great reference book for the family.'],

    [71, 'Daniel Parker', '2026-12-18', 5, 'Packed with facts and amazing photographs', 'There is something interesting on almost every page. The mix of animals, geography and science makes it easy for children to explore different subjects.'],
    [71, 'Olivia Moore', '2026-11-09', 5, 'A book children actually want to browse', 'The photographs are excellent, and the short sections make it easy to read a little at a time. It is great for curious young readers.'],
    [71, 'Henry Carter', '2026-09-27', 4, 'A colorful and useful annual reference', 'The variety of topics is impressive. Some information will naturally become dated over time, but the current edition is enjoyable and informative.'],
    [71, 'Megan Wilson', '2026-08-13', 5, 'A great gift for young explorers', 'The book encourages children to learn about the world beyond their everyday surroundings. The visual presentation is one of its strongest features.'],

    [72, 'Charlotte Reed', '2026-12-15', 5, 'An excellent visual guide to the human body', 'The illustrations make anatomy easier to understand. I especially liked the way the book explains how different organs and systems work together.'],
    [72, 'Michael Parker', '2026-11-04', 4, 'Detailed and educational', 'The diagrams are clear, and the information is well organized. Some sections are quite detailed, but that makes the book useful beyond a first reading.'],
    [72, 'Ava Mitchell', '2026-09-22', 5, 'A great way to learn about anatomy', 'The visual explanations make complex subjects much more approachable. It is a useful resource for curious children and adults alike.']
];

// ==========================================
// REVIEW OBJECTS
// ==========================================

export const reviews = reviewData.map((review, index) => {
    const [productId, name, date, rating, title, text] = review;

    const initials = name
        .split(' ')
        .map(part => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return {
        id: index + 1,
        productId,
        name,
        initials,
        date,
        rating,
        title,
        text,
        verified: true
    };
});