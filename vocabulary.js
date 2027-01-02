
window.VOCAB_SETS = [];

function createVocabSet(level, name, words) {
  return {
    level: level,
    name: name,
    title: name,
    words: words.map(w => ({
      word: w[0],
      type: w[1],
      uz: w[2],
      ru: w[3],
      definition: w[4],
      example: w[5]
    }))

const beginnerSets = [
  {
    name: "People and Family",
    words: [
      ["Person","noun","shaxs","человек","A human being.","Every person deserves respect."],
      ["People","noun","odamlar","люди","Human beings in general.","Many people enjoy reading."],
      ["Family","noun","oila","семья","A group of related people.","My family is very important to me."],
      ["Mother","noun","ona","мать","A female parent.","My mother works at a school."],
      ["Father","noun","ota","отец","A male parent.","My father likes gardening."],
      ["Parent","noun","ota yoki ona","родитель","A mother or father.","A parent cares for their child."],
      ["Child","noun","bola","ребёнок","A young person.","The child is playing outside."],
      ["Son","noun","o‘g‘il","сын","A male child.","Their son studies English."],
      ["Daughter","noun","qiz farzand","дочь","A female child.","Their daughter is ten years old."],
      ["Brother","noun","aka yoki uka","брат","A male sibling.","My brother enjoys football."],
      ["Sister","noun","opa yoki singil","сестра","A female sibling.","My sister reads every evening."],
      ["Grandfather","noun","bobo","дедушка","The father of someone's parent.","My grandfather tells interesting stories."],
      ["Grandmother","noun","buvi","бабушка","The mother of someone's parent.","My grandmother makes delicious food."],
      ["Grandparent","noun","bobo yoki buvi","бабушка или дедушка","The parent of someone's mother or father.","I visit my grandparents often."],
      ["Husband","noun","er","муж","A married man.","Her husband is a teacher."],
      ["Wife","noun","xotin","жена","A married woman.","His wife is a doctor."],
      ["Uncle","noun","amaki yoki tog‘a","дядя","The brother of a parent.","My uncle lives in Samarkand."],
      ["Aunt","noun","amma yoki xola","тётя","The sister of a parent.","My aunt visits us on Sundays."],
      ["Cousin","noun","amakivachcha yoki xolavachcha","двоюродный брат или сестра","A child of your aunt or uncle.","My cousin is my classmate."],
      ["Relative","noun","qarindosh","родственник","A member of your family.","We invited every relative."],
      ["Ancestor","noun","ajdod","предок","A person in your family who lived long ago.","We learn about our ancestors."],
      ["Baby","noun","chaqaloq","младенец","A very young child.","The baby is sleeping."],
      ["Adult","noun","katta yoshli odam","взрослый","A fully grown person.","Every adult has responsibilities."],
      ["Teenager","noun","o‘smir","подросток","A person aged between 13 and 19.","The teenager enjoys learning languages."],
      ["Friend","noun","do‘st","друг","A person you know and like.","My friend helps me study."],
      ["Best friend","noun","eng yaqin do‘st","лучший друг","Your closest friend.","My best friend is very helpful."],
      ["Neighbour","noun","qo‘shni","сосед","A person who lives near you.","Our neighbour is very friendly."],
      ["Guest","noun","mehmon","гость","A person invited to a place.","We welcomed our guests."],
      ["Visitor","noun","tashrif buyuruvchi","посетитель","A person who visits a place.","The museum has many visitors."],
      ["Teacher","noun","o‘qituvchi","учитель","A person who teaches.","Our teacher explains everything clearly."],
      ["Student","noun","o‘quvchi yoki talaba","ученик или студент","A person who studies.","Every student needs practice."],
      ["Doctor","noun","shifokor","врач","A person trained to treat illnesses.","The doctor examined the patient."],
      ["Nurse","noun","hamshira","медсестра","A person who cares for sick people.","The nurse helped the patient."],
      ["Driver","noun","haydovchi","водитель","A person who drives a vehicle.","The driver stopped the bus."],
      ["Farmer","noun","fermer","фермер","A person who grows crops or raises animals.","The farmer grows vegetables."],
      ["Worker","noun","ishchi","рабочий","A person who does a job.","The worker starts early."],
      ["Manager","noun","menejer","менеджер","A person who controls or organises work.","The manager organised the meeting."],
      ["Leader","noun","yetakchi","лидер","A person who guides others.","A good leader listens to people."],
      ["Customer","noun","mijoz","клиент","A person who buys something.","The customer asked a question."],
      ["Police officer","noun","politsiya xodimi","полицейский","A person who helps enforce the law.","The police officer helped us."],
      ["Artist","noun","rassom yoki san’atkor","художник","A person who creates art.","The artist painted a beautiful picture."],
      ["Singer","noun","qo‘shiqchi","певец","A person who sings.","The singer performed on stage."],
      ["Actor","noun","aktyor","актёр","A person who performs in films or plays.","The actor appeared in a new film."],
      ["Writer","noun","yozuvchi","писатель","A person who writes books or texts.","The writer published a book."],
      ["Engineer","noun","muhandis","инженер","A person who designs or builds things.","The engineer designed a bridge."],
      ["Scientist","noun","olim","учёный","A person who studies science.","The scientist conducted an experiment."],
      ["Lawyer","noun","advokat","адвокат","A person who works with the law.","The lawyer explained the rules."],
      ["Police","noun","politsiya","полиция","The organisation that protects the public and enforces laws.","The police arrived quickly."],
      ["Team","noun","jamoa","команда","A group working together.","Our team won the competition."],
      ["Classmate","noun","sinfdosh","одноклассник","A person in the same class as you.","My classmate shared the notes."]
    ]
  }
];

beginnerSets.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 50 words loaded.");

const beginnerSetsPart2 = [
  {
    name: "Home and Daily Life",
    words: [
      ["House","noun","uy","дом","A building where people live.","Our house is near the school."],
      ["Home","noun","uy, xonadon","дом","The place where someone lives.","I feel comfortable at home."],
      ["Room","noun","xona","комната","A part of a building.","My room is clean."],
      ["Bedroom","noun","yotoqxona","спальня","A room used for sleeping.","My bedroom has a large window."],
      ["Bathroom","noun","hammom","ванная","A room used for washing.","The bathroom is upstairs."],
      ["Kitchen","noun","oshxona","кухня","A room where food is prepared.","My mother is in the kitchen."],
      ["Living room","noun","mehmonxona","гостиная","A room where people relax.","We watch television in the living room."],
      ["Door","noun","eshik","дверь","A movable entrance to a room.","Please close the door."],
      ["Window","noun","deraza","окно","An opening in a wall that lets in light.","Open the window, please."],
      ["Wall","noun","devor","стена","A vertical structure around a room.","There is a picture on the wall."],
      ["Floor","noun","pol","пол","The bottom surface of a room.","The floor is clean."],
      ["Ceiling","noun","shift","потолок","The top inside surface of a room.","The ceiling is white."],
      ["Roof","noun","tom","крыша","The covering on top of a building.","The roof protects us from rain."],
      ["Stairs","noun","zinapoya","лестница","Steps used to move between floors.","The stairs are narrow."],
      ["Table","noun","stol","стол","Furniture with a flat top.","The books are on the table."],
      ["Chair","noun","stul","стул","A seat for one person.","Please take a chair."],
      ["Bed","noun","karavot","кровать","Furniture used for sleeping.","My bed is comfortable."],
      ["Sofa","noun","divan","диван","A soft seat for several people.","The sofa is in the living room."],
      ["Desk","noun","yozuv stoli","письменный стол","A table used for studying or working.","My laptop is on the desk."],
      ["Cupboard","noun","shkaf","шкаф","Furniture used for storing things.","The plates are in the cupboard."],
      ["Mirror","noun","ko‘zgu","зеркало","A surface that reflects an image.","She looked in the mirror."],
      ["Lamp","noun","chiroq","лампа","A device that produces light.","Turn on the lamp."],
      ["Clock","noun","soat","часы","A device that shows the time.","The clock is on the wall."],
      ["Key","noun","kalit","ключ","A small object used to open a lock.","I cannot find my key."],
      ["Bag","noun","sumka","сумка","A container used for carrying things.","My bag is heavy."],
      ["Phone","noun","telefon","телефон","A device used to communicate.","My phone is on the desk."],
      ["Television","noun","televizor","телевизор","A device used to watch programmes.","We watched the news on television."],
      ["Computer","noun","kompyuter","компьютер","An electronic machine that processes information.","I use a computer for studying."],
      ["Fridge","noun","muzlatkich","холодильник","A machine that keeps food cold.","The milk is in the fridge."],
      ["Washing machine","noun","kir yuvish mashinasi","стиральная машина","A machine used to wash clothes.","The washing machine is working."],
      ["Clean","verb","tozalamoq","чистить","To remove dirt.","I clean my room every weekend."],
      ["Wash","verb","yuvmoq","мыть","To clean something with water.","I wash my hands before eating."],
      ["Cook","verb","ovqat pishirmoq","готовить","To prepare food using heat.","My father can cook well."],
      ["Eat","verb","yemoq","есть","To put food into your mouth.","We eat dinner together."],
      ["Drink","verb","ichmoq","пить","To take liquid into your body.","I drink water every morning."],
      ["Sleep","verb","uxlamoq","спать","To rest with your eyes closed.","I sleep eight hours each night."],
      ["Wake up","phrasal verb","uyg‘onmoq","просыпаться","To stop sleeping.","I wake up early on weekdays."],
      ["Get dressed","phrase","kiyinmoq","одеваться","To put clothes on.","I get dressed after breakfast."],
      ["Brush","verb","tozalamoq, cho‘tkalamoq","чистить щёткой","To clean using a brush.","I brush my teeth twice a day."],
      ["Shower","noun/verb","dush; dush qabul qilmoq","душ; принимать душ","A wash under running water.","I take a shower every morning."],
      ["Breakfast","noun","nonushta","завтрак","The first meal of the day.","I have breakfast at seven."],
      ["Lunch","noun","tushlik","обед","A meal eaten around midday.","We have lunch at school."],
      ["Dinner","noun","kechki ovqat","ужин","The main evening meal.","Dinner is ready."],
      ["Morning","noun","ertalab","утро","The early part of the day.","I study English in the morning."],
      ["Afternoon","noun","tushdan keyin","день, после полудня","The part of the day after midday.","I play volleyball in the afternoon."],
      ["Evening","noun","kechqurun","вечер","The later part of the day.","We read books in the evening."],
      ["Night","noun","tun","ночь","The dark part of the day.","It is quiet at night."],
      ["Routine","noun","kun tartibi","распорядок","The usual way of doing daily activities.","My daily routine is quite busy."],
      ["Rest","noun/verb","dam; dam olmoq","отдых; отдыхать","A period of relaxation.","I rest after school."],
      ["Chore","noun","uy yumushi","домашняя обязанность","A small task that needs to be done at home.","Washing dishes is my daily chore."]
    ]
  }
];

beginnerSetsPart2.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 100 words loaded.");

const beginnerSetsPart3 = [
  {
    name: "Food and Health",
    words: [
      ["Food","noun","ovqat","еда","Things people eat.","Healthy food is important."],
      ["Meal","noun","taom","приём пищи","Food eaten at a particular time.","We share a meal every evening."],
      ["Bread","noun","non","хлеб","Food made from flour and baked.","I bought fresh bread."],
      ["Rice","noun","guruch","рис","Small grains used as food.","We eat rice for lunch."],
      ["Meat","noun","go‘sht","мясо","Animal flesh eaten as food.","This shop sells fresh meat."],
      ["Chicken","noun","tovuq go‘shti","курица","A common type of poultry and its meat.","We had chicken for dinner."],
      ["Fish","noun","baliq","рыба","An animal that lives in water and is eaten as food.","Fish is popular in our town."],
      ["Egg","noun","tuxum","яйцо","An oval object produced by a bird.","I eat an egg for breakfast."],
      ["Milk","noun","sut","молоко","A white drink produced by mammals.","She drinks milk every morning."],
      ["Cheese","noun","pishloq","сыр","A food made from milk.","I like cheese sandwiches."],
      ["Butter","noun","sariyog‘","масло","A soft yellow food made from cream.","Put some butter on the bread."],
      ["Fruit","noun","meva","фрукты","The sweet part of a plant that contains seeds.","Fruit is a good snack."],
      ["Apple","noun","olma","яблоко","A round fruit that can be red or green.","He ate an apple."],
      ["Banana","noun","banan","банан","A long curved yellow fruit.","I bought two bananas."],
      ["Orange","noun","apelsin","апельсин","A round citrus fruit.","This orange is sweet."],
      ["Vegetable","noun","sabzavot","овощ","A plant or part of a plant eaten as food.","We should eat vegetables."],
      ["Potato","noun","kartoshka","картофель","A round vegetable that grows underground.","Potatoes are used in many dishes."],
      ["Tomato","noun","pomidor","помидор","A soft red fruit used as a vegetable.","Add a tomato to the salad."],
      ["Carrot","noun","sabzi","морковь","A long orange vegetable.","Rabbits are often shown eating carrots."],
      ["Onion","noun","piyoz","лук","A vegetable with a strong smell and taste.","Chop the onion carefully."],
      ["Soup","noun","sho‘rva","суп","A liquid food, usually served warm.","My grandmother makes delicious soup."],
      ["Salad","noun","salat","салат","A dish made from vegetables or other ingredients.","We ordered a fresh salad."],
      ["Sugar","noun","shakar","сахар","A sweet substance used in food.","I don't add much sugar to tea."],
      ["Salt","noun","tuz","соль","A white substance used to add flavour.","Add a little salt."],
      ["Pepper","noun","murch","перец","A spice used to add flavour.","This soup needs some pepper."],
      ["Water","noun","suv","вода","A clear liquid essential for life.","Drink enough water every day."],
      ["Juice","noun","sharbat","сок","A drink made from fruit or vegetables.","She ordered orange juice."],
      ["Tea","noun","choy","чай","A drink made by adding hot water to leaves.","Uzbek people often drink tea."],
      ["Coffee","noun","qahva","кофе","A drink made from roasted coffee beans.","My father drinks coffee in the morning."],
      ["Breakfast","noun","nonushta","завтрак","The first meal of the day.","Breakfast is ready."],
      ["Restaurant","noun","restoran","ресторан","A place where people buy and eat meals.","We visited a new restaurant."],
      ["Menu","noun","menyu","меню","A list of food and drinks available.","Can I see the menu, please?"],
      ["Waiter","noun","ofitsiant","официант","A person who serves customers in a restaurant.","The waiter brought our food."],
      ["Hungry","adjective","och","голодный","Needing or wanting food.","I am hungry after school."],
      ["Thirsty","adjective","chanqagan","испытывающий жажду","Needing or wanting a drink.","She is thirsty after running."],
      ["Delicious","adjective","mazali","вкусный","Having a very pleasant taste.","The food was delicious."],
      ["Sweet","adjective","shirin","сладкий","Having a taste like sugar.","This cake is very sweet."],
      ["Sour","adjective","nordon","кислый","Having an acidic taste.","The lemon tastes sour."],
      ["Fresh","adjective","yangi, barra","свежий","Recently made, picked, or prepared.","We bought fresh vegetables."],
      ["Healthy","adjective","sog‘lom","здоровый","Good for your health.","A healthy lifestyle is important."],
      ["Health","noun","sog‘liq","здоровье","The condition of your body and mind.","Exercise can improve your health."],
      ["Hospital","noun","shifoxona","больница","A place where sick people receive medical care.","The hospital is near our house."],
      ["Medicine","noun","dori","лекарство","A substance used to treat illness.","The doctor prescribed medicine."],
      ["Ill","adjective","kasal","больной","Not feeling healthy.","He stayed home because he was ill."],
      ["Sick","adjective","kasal","больной","Unwell or affected by illness.","She feels sick today."],
      ["Pain","noun","og‘riq","боль","An unpleasant physical feeling.","He has pain in his leg."],
      ["Headache","noun","bosh og‘rig‘i","головная боль","Pain in the head.","I have a headache."],
      ["Exercise","noun/verb","mashq; mashq qilmoq","упражнение; заниматься","Physical activity that keeps the body active.","Regular exercise is beneficial."],
      ["Rest","noun/verb","dam; dam olmoq","отдых; отдыхать","A period of relaxation or sleep.","You need some rest."],
      ["Appointment","noun","qabul vaqti","приём, встреча","An arranged meeting at a particular time.","I have a doctor's appointment."]
    ]
  }
];

beginnerSetsPart3.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 150 words loaded.");

const beginnerSetsPart4 = [
  {
    name: "Education and School",
    words: [
      ["School","noun","maktab","школа","A place where children learn.","My school is near my home."],
      ["University","noun","universitet","университет","An institution where people study for degrees.","She wants to attend university."],
      ["College","noun","kollej","колледж","An educational institution for further study.","He studies at a local college."],
      ["Class","noun","sinf, dars","класс, урок","A group of students or a lesson.","Our English class starts at nine."],
      ["Classroom","noun","sinf xonasi","классная комната","A room where students have lessons.","The classroom is bright."],
      ["Lesson","noun","dars","урок","A period of teaching.","Today's lesson was interesting."],
      ["Subject","noun","fan","предмет","An area of study.","Mathematics is my favourite subject."],
      ["English","noun","ingliz tili","английский язык","A language spoken in many countries.","I study English every day."],
      ["Mathematics","noun","matematika","математика","The study of numbers and calculations.","Mathematics helps develop logical thinking."],
      ["Science","noun","fan, ilm-fan","наука","The study of the natural world.","Science explains how nature works."],
      ["History","noun","tarix","история","The study of past events.","We learned about ancient history."],
      ["Geography","noun","geografiya","география","The study of places and the Earth.","Geography is an interesting subject."],
      ["Literature","noun","adabiyot","литература","Written artistic works and their study.","She enjoys studying literature."],
      ["Language","noun","til","язык","A system of communication.","Learning another language takes time."],
      ["Book","noun","kitob","книга","A written or printed work.","I borrowed a book from the library."],
      ["Notebook","noun","daftar","тетрадь","A book used for writing notes.","Write the answer in your notebook."],
      ["Dictionary","noun","lug‘at","словарь","A book or resource explaining words.","I use a dictionary to learn vocabulary."],
      ["Library","noun","kutubxona","библиотека","A place where books can be read or borrowed.","The library is quiet."],
      ["Page","noun","sahifa","страница","One side of a sheet in a book.","Read the first page."],
      ["Paper","noun","qog‘oz","бумага","Thin material used for writing or printing.","Please give me a piece of paper."],
      ["Pen","noun","ruchka","ручка","A tool used for writing with ink.","My pen is blue."],
      ["Pencil","noun","qalam","карандаш","A tool used for writing or drawing.","I need a pencil."],
      ["Eraser","noun","o‘chirg‘ich","ластик","An object used to remove pencil marks.","Can I borrow your eraser?"],
      ["Ruler","noun","chizg‘ich","линейка","A straight tool used for measuring.","Use a ruler to draw a line."],
      ["Board","noun","doska","доска","A flat surface used for writing or displaying information.","The teacher wrote on the board."],
      ["Computer","noun","kompyuter","компьютер","An electronic device for processing information.","Students use computers in class."],
      ["Homework","noun","uy vazifasi","домашнее задание","Schoolwork completed outside class.","I finished my homework early."],
      ["Project","noun","loyiha","проект","A planned piece of work.","Our group started a science project."],
      ["Question","noun","savol","вопрос","A sentence asking for information.","Please answer the question."],
      ["Answer","noun/verb","javob; javob bermoq","ответ; отвечать","A response to a question.","I know the answer."],
      ["Example","noun","misol","пример","Something that shows how a rule works.","The teacher gave an example."],
      ["Exercise","noun","mashq","упражнение","A task designed for practice.","Complete exercise five."],
      ["Test","noun","test, sinov","тест","An examination of knowledge or ability.","We have a vocabulary test."],
      ["Exam","noun","imtihon","экзамен","A formal test of knowledge.","My exam is next week."],
      ["Mark","noun","baho, ball","оценка","A score given for schoolwork.","She received a high mark."],
      ["Grade","noun","baho, sinf","оценка, класс","A result or level in education.","He got a good grade."],
      ["Certificate","noun","sertifikat","сертификат","An official document proving achievement.","She received an English certificate."],
      ["Graduate","verb/noun","bitirmoq; bitiruvchi","оканчивать; выпускник","To complete a course of study.","He hopes to graduate next year."],
      ["Learn","verb","o‘rganmoq","учить, узнавать","To gain knowledge or a skill.","I want to learn English."],
      ["Study","verb","o‘qimoq, o‘rganmoq","учиться","To spend time learning.","I study for two hours."],
      ["Teach","verb","o‘qitmoq","преподавать","To help someone learn.","Teachers teach new ideas."],
      ["Explain","verb","tushuntirmoq","объяснять","To make something clear.","Please explain this rule."],
      ["Understand","verb","tushunmoq","понимать","To know the meaning of something.","I understand the lesson."],
      ["Remember","verb","eslab qolmoq","помнить","To keep something in your memory.","Remember these new words."],
      ["Forget","verb","unutmoq","забывать","To fail to remember something.","Don't forget your notebook."],
      ["Improve","verb","yaxshilamoq","улучшать","To make something better.","Practice will improve your English."],
      ["Practise","verb","mashq qilmoq","практиковаться","To do something repeatedly to develop a skill.","I practise speaking every day."],
      ["Repeat","verb","takrorlamoq","повторять","To say or do something again.","Please repeat the sentence."],
      ["Translate","verb","tarjima qilmoq","переводить","To change words into another language.","Translate this paragraph into Uzbek."],
      ["Prepare","verb","tayyorlanmoq","готовиться","To get ready for something.","I prepare for my exam."]
    ]
  }
];

beginnerSetsPart4.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 200 words loaded.");

const beginnerSetsPart5 = [
  {
    name: "Travel and Transport",
    words: [
      ["Travel","verb/noun","sayohat qilmoq; sayohat","путешествовать; путешествие","To go from one place to another.","I love to travel with my family."],
      ["Trip","noun","sayohat","поездка","A journey to a place and back.","We planned a trip to Bukhara."],
      ["Journey","noun","safar","путешествие","The act of travelling from one place to another.","The journey took three hours."],
      ["Tour","noun","sayohat, ekskursiya","тур, экскурсия","A visit to several places for pleasure or education.","We went on a city tour."],
      ["Tourist","noun","sayyoh","турист","A person who visits places for pleasure.","Many tourists visit Samarkand."],
      ["Airport","noun","aeroport","аэропорт","A place where aircraft take off and land.","We arrived at the airport early."],
      ["Airplane","noun","samolyot","самолёт","A vehicle that flies through the air.","The airplane landed safely."],
      ["Flight","noun","aviaqatnov, parvoz","рейс, полёт","A journey made by aircraft.","Our flight leaves at noon."],
      ["Pilot","noun","uchuvchi","пилот","A person who flies an aircraft.","The pilot welcomed the passengers."],
      ["Passenger","noun","yo‘lovchi","пассажир","A person travelling in a vehicle.","Every passenger needs a ticket."],
      ["Train","noun","poyezd","поезд","A series of connected railway vehicles.","The train arrived on time."],
      ["Railway","noun","temiryo‘l","железная дорога","A system of tracks used by trains.","The railway connects two cities."],
      ["Station","noun","bekat, vokzal","станция, вокзал","A place where trains or buses stop.","Meet me at the station."],
      ["Bus","noun","avtobus","автобус","A large vehicle that carries passengers.","I take the bus to school."],
      ["Bus stop","noun","avtobus bekati","автобусная остановка","A place where people wait for buses.","The bus stop is nearby."],
      ["Taxi","noun","taksi","такси","A car that carries passengers for payment.","We took a taxi home."],
      ["Car","noun","mashina","машина","A road vehicle with four wheels.","My uncle bought a new car."],
      ["Bicycle","noun","velosiped","велосипед","A vehicle with two wheels and pedals.","She rides her bicycle every morning."],
      ["Motorcycle","noun","mototsikl","мотоцикл","A two-wheeled motor vehicle.","He travels by motorcycle."],
      ["Boat","noun","qayiq","лодка","A small vehicle used on water.","They travelled across the lake by boat."],
      ["Ship","noun","kema","корабль","A large vessel that travels on water.","The ship crossed the sea."],
      ["Road","noun","yo‘l","дорога","A route for vehicles and people.","This road leads to the city."],
      ["Street","noun","ko‘cha","улица","A public road in a town or city.","Our school is on this street."],
      ["Bridge","noun","ko‘prik","мост","A structure built over a river or road.","The bridge is very old."],
      ["Traffic","noun","transport harakati","дорожное движение","Vehicles moving along roads.","There is heavy traffic today."],
      ["Traffic light","noun","svetofor","светофор","A signal that controls road traffic.","Stop when the traffic light is red."],
      ["Map","noun","xarita","карта","A drawing showing places and locations.","I checked the map before leaving."],
      ["Direction","noun","yo‘nalish","направление","The way in which someone or something moves.","Which direction should we take?"],
      ["Address","noun","manzil","адрес","The details of where someone lives or a place is located.","Please write your address here."],
      ["Ticket","noun","chipta","билет","A document that allows someone to travel or enter a place.","I bought a train ticket."],
      ["Passport","noun","pasport","паспорт","An official document used for international travel.","Do not forget your passport."],
      ["Suitcase","noun","chamadon","чемодан","A case used for carrying clothes when travelling.","My suitcase is full."],
      ["Luggage","noun","bagaj, yuk","багаж","Bags and cases carried during a journey.","Our luggage is in the car."],
      ["Hotel","noun","mehmonxona","отель","A place where travellers can stay.","We booked a hotel room."],
      ["Room reservation","noun","xona band qilish","бронирование номера","An arrangement to keep a room for someone.","I made a room reservation online."],
      ["Guide","noun","gid, yo‘lboshchi","гид","A person who shows visitors around a place.","Our guide explained the history."],
      ["Museum","noun","muzey","музей","A place where historical or artistic objects are displayed.","We visited a history museum."],
      ["Beach","noun","plyaj","пляж","An area of sand or stones beside water.","The beach was beautiful."],
      ["Mountain","noun","tog‘","гора","A very high natural area of land.","We climbed a mountain."],
      ["Village","noun","qishloq","деревня","A small community in the countryside.","My grandparents live in a village."],
      ["City","noun","shahar","город","A large and important town.","Samarkand is a historic city."],
      ["Country","noun","mamlakat","страна","A nation with its own government.","Uzbekistan is my country."],
      ["Abroad","adverb","chet elda","за границей","In or to another country.","She wants to study abroad."],
      ["Arrive","verb","yetib kelmoq","прибывать","To reach a place.","We arrive at school at eight."],
      ["Depart","verb","jo‘nab ketmoq","отправляться","To leave a place.","The train will depart soon."],
      ["Leave","verb","ketmoq","уходить","To go away from a place.","We leave home early."],
      ["Visit","verb","tashrif buyurmoq","посещать","To go to see a person or place.","I want to visit London."],
      ["Explore","verb","o‘rganmoq, kezib chiqmoq","исследовать","To travel around a place to learn about it.","We explored the old city."],
      ["Lost","adjective","adashgan","потерявшийся","Unable to find the correct way.","We got lost in the city."],
      ["Nearby","adverb/adjective","yaqin atrofda","поблизости","Not far away.","There is a shop nearby."]
    ]
  }
];

beginnerSetsPart5.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 250 words loaded.");

const beginnerSetsPart6 = [
  {
    name: "Time and Weather",
    words: [
      ["Time","noun","vaqt","время","The thing measured in hours, minutes and seconds.","Time is very valuable."],
      ["Day","noun","kun","день","A period of 24 hours.","I study every day."],
      ["Week","noun","hafta","неделя","A period of seven days.","I have an exam next week."],
      ["Month","noun","oy","месяц","One of the twelve periods in a year.","January is the first month."],
      ["Year","noun","yil","год","A period of twelve months.","I was born in 2009."],
      ["Today","adverb/noun","bugun","сегодня","On this day.","Today is a busy day."],
      ["Tomorrow","adverb/noun","ertaga","завтра","On the day after today.","We have a meeting tomorrow."],
      ["Yesterday","adverb/noun","kecha","вчера","On the day before today.","Yesterday was cold."],
      ["Weekend","noun","dam olish kunlari","выходные","Saturday and Sunday in many countries.","I play volleyball at the weekend."],
      ["Weekday","noun","ish kuni","будний день","A day from Monday to Friday.","I go to school on weekdays."],
      ["Monday","noun","dushanba","понедельник","The day after Sunday.","Our English lesson is on Monday."],
      ["Tuesday","noun","seshanba","вторник","The day after Monday.","I have mathematics on Tuesday."],
      ["Wednesday","noun","chorshanba","среда","The day after Tuesday.","Wednesday is a busy day."],
      ["Thursday","noun","payshanba","четверг","The day after Wednesday.","We have a test on Thursday."],
      ["Friday","noun","juma","пятница","The day after Thursday.","Friday is the last school day for me."],
      ["Saturday","noun","shanba","суббота","The day after Friday.","I visit my grandparents on Saturday."],
      ["Sunday","noun","yakshanba","воскресенье","The day after Saturday.","We relax on Sunday."],
      ["January","noun","yanvar","январь","The first month of the year.","January is often cold."],
      ["February","noun","fevral","февраль","The second month of the year.","February has fewer days than most months."],
      ["March","noun","mart","март","The third month of the year.","Spring begins in March."],
      ["April","noun","aprel","апрель","The fourth month of the year.","It often rains in April."],
      ["May","noun","may","май","The fifth month of the year.","May is a pleasant month."],
      ["June","noun","iyun","июнь","The sixth month of the year.","Summer starts in June."],
      ["July","noun","iyul","июль","The seventh month of the year.","July can be very hot."],
      ["August","noun","avgust","август","The eighth month of the year.","Many people travel in August."],
      ["September","noun","sentabr","сентябрь","The ninth month of the year.","School often starts in September."],
      ["October","noun","oktabr","октябрь","The tenth month of the year.","Leaves fall in October."],
      ["November","noun","noyabr","ноябрь","The eleventh month of the year.","November can be rainy."],
      ["December","noun","dekabr","декабрь","The twelfth month of the year.","December is the last month."],
      ["Spring","noun","bahor","весна","The season between winter and summer.","Flowers grow in spring."],
      ["Summer","noun","yoz","лето","The warmest season of the year.","We travel during summer."],
      ["Autumn","noun","kuz","осень","The season between summer and winter.","The leaves change colour in autumn."],
      ["Winter","noun","qish","зима","The coldest season of the year.","It sometimes snows in winter."],
      ["Morning","noun","ertalab","утро","The early part of the day.","I read in the morning."],
      ["Afternoon","noun","tushdan keyin","день, после полудня","The part of the day after midday.","I study in the afternoon."],
      ["Evening","noun","kechqurun","вечер","The later part of the day.","We have dinner in the evening."],
      ["Midnight","noun","yarim tun","полночь","Twelve o'clock at night.","The streets were quiet at midnight."],
      ["Noon","noun","tush payti","полдень","Twelve o'clock in the daytime.","We eat lunch at noon."],
      ["Early","adverb/adjective","erta","рано","Before the usual or expected time.","She arrived early."],
      ["Late","adverb/adjective","kech","поздно","After the usual or expected time.","Don't be late for class."],
      ["Soon","adverb","tez orada","скоро","In a short time.","The bus will arrive soon."],
      ["Always","adverb","har doim","всегда","At every time or on every occasion.","I always brush my teeth."],
      ["Usually","adverb","odatda","обычно","In most cases.","I usually walk to school."],
      ["Sometimes","adverb","ba'zan","иногда","On some occasions.","Sometimes I read novels."],
      ["Never","adverb","hech qachon","никогда","Not at any time.","I never miss my lessons."],
      ["Weather","noun","ob-havo","погода","The condition of the atmosphere.","The weather is pleasant today."],
      ["Sun","noun","quyosh","солнце","The star that gives Earth light and heat.","The sun is shining."],
      ["Rain","noun/verb","yomg‘ir; yomg‘ir yog‘moq","дождь; идти о дожде","Water falling from clouds.","Heavy rain started in the evening."],
      ["Snow","noun/verb","qor; qor yog‘moq","снег; идти о снеге","Soft white ice crystals falling from the sky.","Snow covered the streets."],
      ["Wind","noun","shamol","ветер","Moving air.","The wind is strong today."]
    ]
  }
];

beginnerSetsPart6.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 300 words loaded.");

const beginnerSetsPart7 = [
  {
    name: "Common Actions",
    words: [
      ["Go","verb","bormoq","идти","To move from one place to another.","I go to school every morning."],
      ["Come","verb","kelmoq","приходить","To move towards someone or a place.","Please come here."],
      ["Walk","verb","piyoda yurmoq","ходить пешком","To move on foot.","I walk to school."],
      ["Run","verb","yugurmoq","бегать","To move quickly on foot.","The children run in the park."],
      ["Sit","verb","o‘tirmoq","сидеть","To rest on a chair or another surface.","Please sit here."],
      ["Stand","verb","turmoq","стоять","To be upright on your feet.","We stand in a line."],
      ["Open","verb","ochmoq","открывать","To move something so that it is no longer closed.","Open your book."],
      ["Close","verb","yopmoq","закрывать","To shut something.","Please close the window."],
      ["Start","verb","boshlamoq","начинать","To begin doing something.","Let's start the lesson."],
      ["Finish","verb","tugatmoq","заканчивать","To complete something.","I finish school at three."],
      ["Stop","verb","to‘xtamoq","останавливать(ся)","To end an action or movement.","The bus stopped near the station."],
      ["Wait","verb","kutmoq","ждать","To stay until something happens.","Please wait for me."],
      ["Look","verb","qaramoq","смотреть","To direct your eyes towards something.","Look at the board."],
      ["See","verb","ko‘rmoq","видеть","To notice something with your eyes.","I can see the mountains."],
      ["Watch","verb","tomosha qilmoq","смотреть","To look at something for a period of time.","We watch a film together."],
      ["Listen","verb","tinglamoq","слушать","To pay attention to sounds.","Listen to the teacher."],
      ["Hear","verb","eshitmoq","слышать","To notice a sound.","I can hear music."],
      ["Speak","verb","gapirmoq","говорить","To say words using your voice.","Can you speak English?"],
      ["Talk","verb","suhbatlashmoq","разговаривать","To communicate by speaking.","We talk after class."],
      ["Say","verb","aytmoq","говорить","To express something in words.","Please say your name."],
      ["Tell","verb","aytib bermoq","рассказывать","To give information to someone.","Tell me about your day."],
      ["Ask","verb","so‘ramoq","спрашивать","To request information.","May I ask a question?"],
      ["Reply","verb","javob qaytarmoq","отвечать","To answer someone.","Please reply to my message."],
      ["Read","verb","o‘qimoq","читать","To look at and understand written words.","I read books every day."],
      ["Write","verb","yozmoq","писать","To form words using letters.","Write your answer here."],
      ["Draw","verb","rasm chizmoq","рисовать","To make a picture using lines.","She likes to draw flowers."],
      ["Make","verb","yasamoq, qilmoq","делать","To create or produce something.","Let's make a plan."],
      ["Do","verb","qilmoq","делать","To perform an action or task.","I do my homework."],
      ["Give","verb","bermoq","давать","To provide something to someone.","Give me the book, please."],
      ["Take","verb","olmoq","брать","To get or carry something.","Take your bag with you."],
      ["Bring","verb","olib kelmoq","приносить","To carry something to a place.","Bring your notebook tomorrow."],
      ["Buy","verb","sotib olmoq","покупать","To get something by paying money.","I want to buy a new book."],
      ["Sell","verb","sotmoq","продавать","To give something in exchange for money.","They sell fresh fruit."],
      ["Pay","verb","to‘lamoq","платить","To give money for something.","I need to pay for the ticket."],
      ["Use","verb","foydalanmoq","использовать","To do something with a tool or object.","I use my phone for studying."],
      ["Find","verb","topmoq","находить","To discover something that you were looking for.","I cannot find my keys."],
      ["Lose","verb","yo‘qotmoq","терять","To be unable to find something.","Don't lose your ticket."],
      ["Keep","verb","saqlamoq","хранить","To continue having or holding something.","Keep your room clean."],
      ["Put","verb","qo‘ymoq","класть","To place something somewhere.","Put the book on the table."],
      ["Carry","verb","ko‘tarib yurmoq","нести","To hold and move something.","He carries a heavy bag."],
      ["Send","verb","yubormoq","отправлять","To make something go to another person or place.","Send me a message."],
      ["Receive","verb","qabul qilmoq","получать","To get something from someone.","I received your email."],
      ["Help","verb","yordam bermoq","помогать","To make something easier for someone.","Can you help me?"],
      ["Work","verb","ishlamoq","работать","To do a job or activity.","My parents work hard."],
      ["Play","verb","o‘ynamoq","играть","To take part in a game or activity.","We play volleyball after school."],
      ["Meet","verb","uchrashmoq","встречаться","To come together with someone.","I will meet my friend tomorrow."],
      ["Call","verb","qo‘ng‘iroq qilmoq","звонить","To contact someone by telephone.","I will call you later."],
      ["Choose","verb","tanlamoq","выбирать","To decide which thing you want.","Choose your favourite book."],
      ["Change","verb","o‘zgartirmoq","менять","To make something different.","I want to change my routine."],
      ["Try","verb","urinib ko‘rmoq","пытаться","To make an effort to do something.","Always try your best."]
    ]
  }
];

beginnerSetsPart7.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 350 words loaded.");

const beginnerSetsPart8 = [
  {
    name: "Basic Adjectives",
    words: [
      ["Good","adjective","yaxshi","хороший","Having a positive quality.","She is a good student."],
      ["Bad","adjective","yomon","плохой","Not good or pleasant.","The weather is bad today."],
      ["Big","adjective","katta","большой","Large in size.","They live in a big house."],
      ["Small","adjective","kichik","маленький","Little in size.","I have a small bag."],
      ["Large","adjective","katta, keng","большой","Big in size or amount.","This is a large room."],
      ["Long","adjective","uzun","длинный","Having great length.","The road is long."],
      ["Short","adjective","qisqa, kalta","короткий","Not long in length or time.","The film was short."],
      ["Tall","adjective","baland bo‘yli","высокий","Having greater than average height.","My brother is tall."],
      ["Low","adjective","past","низкий","Not high.","The table is too low."],
      ["High","adjective","baland","высокий","Far above the ground or usual level.","The mountain is very high."],
      ["Old","adjective","eski, qari","старый","Having existed for a long time.","This is an old building."],
      ["New","adjective","yangi","новый","Recently made or obtained.","I bought a new notebook."],
      ["Young","adjective","yosh","молодой","Having lived for a short time.","The young boy is cheerful."],
      ["Beautiful","adjective","chiroyli","красивый","Very attractive to look at.","Samarkand is a beautiful city."],
      ["Ugly","adjective","xunuk","некрасивый","Unpleasant to look at.","The building looked ugly."],
      ["Easy","adjective","oson","лёгкий","Not difficult to do or understand.","This question is easy."],
      ["Difficult","adjective","qiyin","трудный","Not easy to do or understand.","The exam was difficult."],
      ["Hard","adjective","qattiq, qiyin","твёрдый, трудный","Not soft or requiring much effort.","Learning a language takes hard work."],
      ["Soft","adjective","yumshoq","мягкий","Easy to press or change in shape.","This pillow is soft."],
      ["Hot","adjective","issiq","горячий","Having a high temperature.","The tea is hot."],
      ["Cold","adjective","sovuq","холодный","Having a low temperature.","It is cold outside."],
      ["Warm","adjective","iliq","тёплый","Having a comfortably high temperature.","The room is warm."],
      ["Cool","adjective","salqin","прохладный","Slightly cold.","The evening air is cool."],
      ["Fast","adjective/adverb","tez","быстрый","Moving or happening quickly.","That car is very fast."],
      ["Slow","adjective","sekin","медленный","Moving or happening without speed.","The internet is slow today."],
      ["Quick","adjective","tez, chaqqon","быстрый","Done or happening in a short time.","Let's have a quick break."],
      ["Strong","adjective","kuchli","сильный","Having great physical or mental power.","She is a strong athlete."],
      ["Weak","adjective","kuchsiz","слабый","Not strong.","The signal is weak."],
      ["Rich","adjective","boy","богатый","Having a lot of money or valuable possessions.","The city has a rich history."],
      ["Poor","adjective","kambag‘al","бедный","Having little money or resources.","The organisation helps poor families."],
      ["Happy","adjective","xursand","счастливый","Feeling pleasure or joy.","I am happy to see you."],
      ["Sad","adjective","xafa","грустный","Feeling unhappy.","He felt sad after the film."],
      ["Angry","adjective","jahli chiqqan","злой","Feeling strong displeasure.","She was angry about the mistake."],
      ["Tired","adjective","charchagan","уставший","Needing rest or sleep.","I feel tired after school."],
      ["Busy","adjective","band","занятой","Having a lot of things to do.","My father is busy today."],
      ["Free","adjective","bo‘sh, bepul","свободный, бесплатный","Not busy or not costing money.","Are you free this afternoon?"],
      ["Interesting","adjective","qiziqarli","интересный","Making you want to know more.","The book is interesting."],
      ["Boring","adjective","zerikarli","скучный","Not interesting or exciting.","The lesson was boring."],
      ["Funny","adjective","kulgili","смешной","Making people laugh.","That story is funny."],
      ["Kind","adjective","mehribon","добрый","Friendly and helpful.","Our neighbour is kind."],
      ["Friendly","adjective","do‘stona","дружелюбный","Acting in a pleasant and welcoming way.","The people here are friendly."],
      ["Polite","adjective","odobli","вежливый","Showing good manners and respect.","Be polite to other people."],
      ["Rude","adjective","qo‘pol","грубый","Not showing respect or good manners.","It is rude to interrupt."],
      ["Clever","adjective","aqlli","умный","Quick to learn and understand.","She is a clever student."],
      ["Smart","adjective","aqlli","умный","Intelligent or well presented.","He is a smart young man."],
      ["Careful","adjective","ehtiyotkor","осторожный","Taking care to avoid mistakes or danger.","Be careful when crossing the road."],
      ["Important","adjective","muhim","важный","Having great value or meaning.","Education is important."],
      ["Different","adjective","har xil, boshqacha","разный, другой","Not the same as something else.","We have different opinions."],
      ["Same","adjective","bir xil","одинаковый","Not different.","We study at the same school."],
      ["Ready","adjective","tayyor","готовый","Prepared for something.","I am ready for the lesson."]
    ]
  }
];

beginnerSetsPart8.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 400 words loaded.");

const beginnerSetsPart9 = [
  {
    name: "Communication and Society",
    words: [
      ["Communication","noun","muloqot","общение","The exchange of information between people.","Good communication builds trust."],
      ["Conversation","noun","suhbat","разговор","An informal talk between people.","We had a long conversation."],
      ["Message","noun","xabar","сообщение","Information sent to another person.","I received your message."],
      ["Email","noun","elektron pochta","электронная почта","A message sent electronically.","Please send me an email."],
      ["Letter","noun","xat","письмо","A written message sent to someone.","She wrote a letter to her friend."],
      ["News","noun","yangiliklar","новости","Information about recent events.","I watch the news every evening."],
      ["Information","noun","ma'lumot","информация","Facts or details about something.","I need more information."],
      ["Story","noun","hikoya","история, рассказ","A description of events, real or imagined.","My grandfather told us a story."],
      ["Idea","noun","g‘oya","идея","A thought or suggestion.","That is a great idea."],
      ["Opinion","noun","fikr","мнение","A person's view about something.","Everyone can share an opinion."],
      ["Problem","noun","muammo","проблема","Something difficult that needs a solution.","We need to solve this problem."],
      ["Solution","noun","yechim","решение","An answer to a problem.","We found a simple solution."],
      ["Reason","noun","sabab","причина","The explanation for something.","What is the reason for your decision?"],
      ["Example","noun","misol","пример","Something that helps explain an idea.","Can you give me an example?"],
      ["Advice","noun","maslahat","совет","An opinion about what someone should do.","My teacher gave me useful advice."],
      ["Suggestion","noun","taklif","предложение","An idea offered for consideration.","Thank you for your suggestion."],
      ["Promise","noun/verb","va’da; va’da bermoq","обещание; обещать","A statement that you will do something.","He made a promise to help."],
      ["Truth","noun","haqiqat","правда","The quality of being true.","Always tell the truth."],
      ["Lie","noun/verb","yolg‘on; yolg‘on gapirmoq","ложь; лгать","Something that is not true.","It is wrong to tell a lie."],
      ["Language","noun","til","язык","A system of words used to communicate.","English is an international language."],
      ["Word","noun","so‘z","слово","A unit of language with meaning.","I learned a new word."],
      ["Sentence","noun","gap","предложение","A group of words expressing a complete thought.","Write one sentence about yourself."],
      ["Meaning","noun","ma’no","значение","What a word or expression communicates.","What is the meaning of this word?"],
      ["Pronunciation","noun","talaffuz","произношение","The way a word is spoken.","Your pronunciation is improving."],
      ["Voice","noun","ovoz","голос","The sound produced when someone speaks.","She has a clear voice."],
      ["Sound","noun","tovush","звук","Something that can be heard.","I heard a strange sound."],
      ["Conversation partner","noun","suhbatdosh","собеседник","A person you talk with.","My conversation partner speaks English."],
      ["Meeting","noun","uchrashuv, yig‘ilish","встреча, собрание","An occasion when people come together.","We have a meeting tomorrow."],
      ["Discussion","noun","muhokama","обсуждение","A conversation about a particular subject.","The students had a discussion."],
      ["Debate","noun","bahs, munozara","дебаты","A formal discussion of different opinions.","Our school organised a debate."],
      ["Speech","noun","nutq","речь","A talk given to an audience.","He gave an excellent speech."],
      ["Audience","noun","tinglovchilar, tomoshabinlar","аудитория","A group of people watching or listening.","The audience listened carefully."],
      ["Community","noun","hamjamiyat","сообщество","People living in the same area or sharing interests.","Our community supports education."],
      ["Society","noun","jamiyat","общество","People living together in an organised way.","Education benefits society."],
      ["Culture","noun","madaniyat","культура","The traditions and way of life of a group.","Uzbek culture has a rich history."],
      ["Tradition","noun","an’ana","традиция","A custom passed from one generation to another.","Respecting elders is an important tradition."],
      ["Custom","noun","urf-odat","обычай","A usual way of behaving in a group.","Every country has its own customs."],
      ["Rule","noun","qoida","правило","An instruction about what is allowed.","Follow the school rules."],
      ["Law","noun","qonun","закон","An official rule made by a government.","Everyone should respect the law."],
      ["Right","noun","huquq","право","Something a person is legally or morally allowed to have.","Education is a basic right."],
      ["Responsibility","noun","mas’uliyat","ответственность","A duty to deal with something.","Students have a responsibility to study."],
      ["Respect","noun/verb","hurmat; hurmat qilmoq","уважение; уважать","A feeling of admiration or consideration.","We should respect other people."],
      ["Support","noun/verb","qo‘llab-quvvatlash; qo‘llab-quvvatlamoq","поддержка; поддерживать","Help or encouragement given to someone.","My family gives me support."],
      ["Volunteer","noun/verb","ko‘ngilli; ko‘ngilli bo‘lmoq","волонтёр; добровольно помогать","A person who offers help without payment.","I volunteer at local events."],
      ["Event","noun","tadbir","мероприятие","Something organised that happens at a particular time.","Our school held a special event."],
      ["Organisation","noun","tashkilot","организация","A group formed for a particular purpose.","The organisation helps young people."],
      ["Project","noun","loyiha","проект","A planned activity with a particular goal.","We started a community project."],
      ["Competition","noun","musobaqa","соревнование","An event in which people try to win.","She entered a speaking competition."],
      ["Success","noun","muvaffaqiyat","успех","The achievement of a goal.","Hard work can lead to success."],
      ["Opportunity","noun","imkoniyat","возможность","A chance to do something.","This programme offers a great opportunity."]
    ]
  }
];

beginnerSetsPart9.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 450 words loaded.");
const beginnerSetsPart10 = [
  {
    name: "Places, Buildings and Nature",
    words: [
      ["Supermarket", "noun", "supermarket", "супермаркет", "A large shop selling food and household products.", "I buy food at the supermarket."],
      ["Bakery", "noun", "nonvoyxona", "пекарня", "A place where bread and cakes are made or sold.", "There is a bakery near my school."],
      ["Pharmacy", "noun", "dorixona", "аптека", "A shop where medicines are sold.", "She went to the pharmacy."],
      ["Bank", "noun", "bank", "банк", "A place where people keep and manage money.", "My father went to the bank."],
      ["Library", "noun", "kutubxona", "библиотека", "A place where people can read or borrow books.", "I study in the library."],
      ["Museum", "noun", "muzey", "музей", "A building where historical or artistic objects are displayed.", "We visited a history museum."],
      ["Cinema", "noun", "kinoteatr", "кинотеатр", "A place where films are shown.", "We watched a film at the cinema."],
      ["Theatre", "noun", "teatr", "театр", "A place where plays are performed.", "The theatre is very beautiful."],
      ["Stadium", "noun", "stadion", "стадион", "A large place where sports events happen.", "The football match is at the stadium."],
      ["Playground", "noun", "bolalar maydonchasi", "детская площадка", "An outdoor area where children play.", "The children are in the playground."],
      ["Office", "noun", "idora", "офис", "A place where people work at desks.", "My uncle works in an office."],
      ["Factory", "noun", "zavod", "завод", "A building where products are made.", "The factory produces cars."],
      ["Airport", "noun", "aeroport", "аэропорт", "A place where aircraft arrive and depart.", "We arrived at the airport early."],
      ["Station", "noun", "bekat", "станция", "A place where trains or buses stop.", "The train station is nearby."],
      ["Bridge", "noun", "ko‘prik", "мост", "A structure built over a river or road.", "We walked across the bridge."],
      ["Square", "noun", "maydon", "площадь", "An open public area in a town or city.", "People meet in the main square."],
      ["Village", "noun", "qishloq", "деревня", "A small community in the countryside.", "My grandparents live in a village."],
      ["Capital", "noun", "poytaxt", "столица", "The main city of a country.", "Tashkent is the capital of Uzbekistan."],
      ["Neighbourhood", "noun", "mahalla", "район", "An area where people live.", "Our neighbourhood is quiet."],
      ["Address", "noun", "manzil", "адрес", "Information showing where someone lives or works.", "Please write your address."],
      ["Entrance", "noun", "kirish joyi", "вход", "A place where people enter a building.", "The entrance is on the left."],
      ["Exit", "noun", "chiqish joyi", "выход", "A place where people leave a building.", "Where is the nearest exit?"],
      ["Corner", "noun", "burchak", "угол", "The place where two sides or streets meet.", "The shop is around the corner."],
      ["Centre", "noun", "markaz", "центр", "The middle part of a place or area.", "The city centre is busy."],
      ["Area", "noun", "hudud", "район", "A particular part of a place.", "This area is very peaceful."],
      ["Building", "noun", "bino", "здание", "A structure with walls and a roof.", "That building is very tall."],
      ["Apartment", "noun", "kvartira", "квартира", "A set of rooms where people live.", "They live in a small apartment."],
      ["Floor", "noun", "qavat", "этаж", "A level of a building.", "Our classroom is on the second floor."],
      ["Roof", "noun", "tom", "крыша", "The top covering of a building.", "The roof is covered with snow."],
      ["Wall", "noun", "devor", "стена", "A vertical structure separating spaces.", "There is a picture on the wall."],
      ["Garden", "noun", "bog‘", "сад", "An area where flowers, plants or vegetables grow.", "My mother has a beautiful garden."],
      ["Field", "noun", "dala", "поле", "An open area of land, often used for farming.", "The children played in the field."],
      ["Forest", "noun", "o‘rmon", "лес", "A large area covered with trees.", "Many animals live in the forest."],
      ["River", "noun", "daryo", "река", "A natural flow of water.", "The river passes through the city."],
      ["Lake", "noun", "ko‘l", "озеро", "A large area of water surrounded by land.", "We swam in the lake."],
      ["Island", "noun", "orol", "остров", "An area of land surrounded by water.", "They visited a beautiful island."],
      ["Desert", "noun", "cho‘l", "пустыня", "A very dry area with little rainfall.", "Camels can live in the desert."],
      ["Mountain", "noun", "tog‘", "гора", "A very high natural area of land.", "We climbed the mountain."],
      ["Hill", "noun", "tepalik", "холм", "A raised area of land smaller than a mountain.", "Their house is on a hill."],
      ["Beach", "noun", "plyaj", "пляж", "An area of sand or small stones beside the sea.", "We spent the afternoon at the beach."],
      ["Ocean", "noun", "okean", "океан", "A very large area of salt water.", "The ocean looks beautiful."],
      ["Cave", "noun", "g‘or", "пещера", "A natural hole in the side of a hill or underground.", "The explorers entered the cave."],
      ["Path", "noun", "so‘qmoq", "тропа", "A small way for walking.", "Follow this path through the garden."],
      ["Ground", "noun", "yer", "земля", "The surface of the earth.", "The ground is wet."],
      ["Stone", "noun", "tosh", "камень", "A small piece of rock.", "He picked up a stone."],
      ["Wood", "noun", "yog‘och", "дерево", "The hard material that comes from trees.", "This table is made of wood."],
      ["Plant", "noun", "o‘simlik", "растение", "A living thing that usually grows in soil.", "Water the plant every day."],
      ["Leaf", "noun", "barg", "лист", "One of the flat green parts of a plant.", "A leaf fell from the tree."],
      ["Insect", "noun", "hasharot", "насекомое", "A small animal with six legs.", "An insect landed on the flower."],
      ["Wildlife", "noun", "yovvoyi tabiat", "дикая природа", "Animals and plants living naturally in an area.", "We should protect wildlife."]
    ]
  }
];

beginnerSetsPart10.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Beginner", set.name, set.words)
  );
});

console.log("EIZ Beginner vocabulary: 500 words loaded.");
const preAdvancedSetsPart1 = [
  {
    name: "Environment and Climate",
    words: [
      ["Environment", "noun", "atrof-muhit", "окружающая среда", "The natural world and the conditions in which people, animals and plants live.", "We must protect the environment."],
      ["Environmental", "adjective", "atrof-muhitga oid", "экологический", "Connected with the natural world.", "Environmental problems affect everyone."],
      ["Pollution", "noun", "ifloslanish", "загрязнение", "The presence of harmful substances in the environment.", "Air pollution is a serious issue."],
      ["Pollute", "verb", "ifloslantirmoq", "загрязнять", "To make air, water or land dirty or harmful.", "Factories can pollute nearby rivers."],
      ["Pollutant", "noun", "ifloslantiruvchi modda", "загрязнитель", "A substance that causes pollution.", "Plastic is a common environmental pollutant."],
      ["Emission", "noun", "chiqindi gaz ajralishi", "выброс", "A substance released into the air, especially gas.", "Vehicle emissions contribute to air pollution."],
      ["Greenhouse gas", "noun", "issiqxona gazi", "парниковый газ", "A gas that traps heat in the atmosphere.", "Carbon dioxide is a greenhouse gas."],
      ["Global warming", "noun", "global isish", "глобальное потепление", "The gradual increase in Earth's average temperature.", "Global warming is changing weather patterns."],
      ["Climate change", "noun", "iqlim o‘zgarishi", "изменение климата", "Long-term changes in temperatures and weather patterns.", "Climate change affects many communities."],
      ["Climate", "noun", "iqlim", "климат", "The usual weather conditions of a particular region.", "The region has a dry climate."],
      ["Drought", "noun", "qurg‘oqchilik", "засуха", "A long period with very little rainfall.", "The drought damaged local agriculture."],
      ["Flood", "noun", "suv toshqini", "наводнение", "A large amount of water covering normally dry land.", "Heavy rain caused a flood."],
      ["Flooding", "noun", "suv bosishi", "затопление", "The process of an area becoming covered with water.", "Flooding disrupted transport."],
      ["Deforestation", "noun", "o‘rmonlarning kesilishi", "вырубка лесов", "The removal of large areas of forest.", "Deforestation threatens many species."],
      ["Conservation", "noun", "muhofaza qilish", "охрана природы", "The protection of nature and natural resources.", "Wildlife conservation requires cooperation."],
      ["Conserve", "verb", "asrab-avaylamoq", "сохранять", "To protect something from damage or loss.", "We should conserve water."],
      ["Preservation", "noun", "saqlab qolish", "сохранение", "The act of keeping something safe or unchanged.", "The preservation of forests is essential."],
      ["Sustainable", "adjective", "barqaror", "устойчивый", "Able to continue without seriously damaging the environment.", "We need sustainable energy sources."],
      ["Sustainability", "noun", "barqarorlik", "устойчивость", "The ability to maintain something over the long term.", "Sustainability should be a business priority."],
      ["Renewable", "adjective", "qayta tiklanadigan", "возобновляемый", "Naturally replaced and not permanently used up.", "Solar power is renewable energy."],
      ["Non-renewable", "adjective", "qayta tiklanmaydigan", "невозобновляемый", "Not naturally replaced within a short period.", "Coal is a non-renewable resource."],
      ["Resource", "noun", "resurs", "ресурс", "A useful supply of something.", "Clean water is a valuable resource."],
      ["Natural resource", "noun", "tabiiy resurs", "природный ресурс", "Something useful obtained from nature.", "Forests are an important natural resource."],
      ["Ecosystem", "noun", "ekotizim", "экосистема", "A community of living things and their surroundings.", "Pollution can damage an ecosystem."],
      ["Biodiversity", "noun", "biologik xilma-xillik", "биоразнообразие", "The variety of living organisms in an area.", "Biodiversity is important for healthy ecosystems."],
      ["Species", "noun", "tur", "вид", "A group of similar living organisms.", "Some species are at risk of extinction."],
      ["Habitat", "noun", "yashash muhiti", "среда обитания", "The natural home of an animal or plant.", "The forest is a habitat for many birds."],
      ["Endangered", "adjective", "yo‘qolib ketish xavfidagi", "находящийся под угрозой исчезновения", "At risk of disappearing completely.", "Several endangered species live in this region."],
      ["Extinction", "noun", "yo‘q bo‘lib ketish", "вымирание", "The complete disappearance of a species.", "Habitat loss can lead to extinction."],
      ["Wildlife", "noun", "yovvoyi tabiat", "дикая природа", "Animals and plants living in natural conditions.", "The national park protects wildlife."],
      ["Defend", "verb", "himoya qilmoq", "защищать", "To protect someone or something from harm.", "Local groups defend natural habitats."],
      ["Organic", "adjective", "organik", "органический", "Produced without certain artificial chemicals.", "They prefer organic vegetables."],
      ["Chemical", "noun", "kimyoviy modda", "химическое вещество", "A substance with a particular chemical composition.", "Some chemicals can harm aquatic life."],
      ["Toxic", "adjective", "zaharli", "токсичный", "Containing substances that can cause harm.", "Toxic waste must be handled carefully."],
      ["Waste", "noun", "chiqindi", "отходы", "Unwanted material that is thrown away.", "Households produce a lot of waste."],
      ["Waste disposal", "noun", "chiqindilarni yo‘q qilish", "утилизация отходов", "The process of getting rid of unwanted materials.", "Proper waste disposal protects public health."],
      ["Recycle", "verb", "qayta ishlamoq", "перерабатывать", "To process used materials so they can be used again.", "We recycle paper and plastic."],
      ["Recycling", "noun", "qayta ishlash", "переработка", "The process of turning used materials into new products.", "Recycling reduces the amount of rubbish."],
      ["Reusable", "adjective", "qayta foydalanish mumkin bo‘lgan", "многоразовый", "Able to be used more than once.", "Bring a reusable shopping bag."],
      ["Biodegradable", "adjective", "tabiiy parchalanadigan", "биоразлагаемый", "Able to break down naturally through biological processes.", "Biodegradable packaging can reduce waste."],
      ["Landfill", "noun", "chiqindi poligoni", "свалка", "A place where waste is buried in the ground.", "Too much rubbish ends up in landfill."],
      ["Contamination", "noun", "zararli moddalar bilan ifloslanish", "загрязнение", "The presence of unwanted or harmful substances.", "Water contamination threatens public health."],
      ["Atmosphere", "noun", "atmosfera", "атмосфера", "The layer of gases surrounding the Earth.", "The atmosphere helps regulate temperature."],
      ["Carbon footprint", "noun", "uglerod izi", "углеродный след", "The total greenhouse gases caused by a person or activity.", "Using public transport can reduce your carbon footprint."],
      ["Solar energy", "noun", "quyosh energiyasi", "солнечная энергия", "Energy obtained from sunlight.", "Solar energy is becoming more affordable."],
      ["Wind energy", "noun", "shamol energiyasi", "энергия ветра", "Energy produced using the movement of air.", "Wind energy can generate electricity."],
      ["Energy-efficient", "adjective", "energiya tejamkor", "энергоэффективный", "Using less energy to perform the same task.", "Energy-efficient buildings cost less to operate."],
      ["Overconsumption", "noun", "haddan tashqari iste'mol", "чрезмерное потребление", "The use of more resources than necessary.", "Overconsumption puts pressure on natural resources."],
      ["Environmental awareness", "noun", "ekologik xabardorlik", "экологическая осведомлённость", "Understanding environmental issues and their effects.", "Schools can increase environmental awareness."],
      ["Eco-friendly", "adjective", "ekologik toza", "экологичный", "Designed to cause little or no environmental harm.", "Many customers choose eco-friendly products."]
    ]
  }
];

preAdvancedSetsPart1.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 50 words loaded.");
const preAdvancedSetsPart3 = [
  {
    name: "Business, Work and Careers",
    words: [
      ["Employment", "noun", "bandlik", "занятость", "The state of having paid work.", "Employment opportunities are increasing."],
      ["Unemployment", "noun", "ishsizlik", "безработица", "The state of not having a job.", "Unemployment remains a major concern."],
      ["Employee", "noun", "xodim", "сотрудник", "A person who works for an organisation.", "Every employee received training."],
      ["Employer", "noun", "ish beruvchi", "работодатель", "A person or organisation that provides jobs.", "The employer offered flexible hours."],
      ["Workforce", "noun", "ishchi kuchi", "рабочая сила", "All the people who work for an organisation or country.", "The company has a skilled workforce."],
      ["Occupation", "noun", "kasb", "профессия", "A person's regular job or profession.", "Teaching is a rewarding occupation."],
      ["Profession", "noun", "kasb", "профессия", "A job requiring specialised education or training.", "Medicine is a respected profession."],
      ["Career", "noun", "karyera", "карьера", "The series of jobs a person has during working life.", "She wants a career in finance."],
      ["Career path", "noun", "kasbiy yo‘l", "карьерный путь", "The direction someone takes in their working life.", "He planned his career path carefully."],
      ["Qualification", "noun", "malaka", "квалификация", "An official skill or certificate needed for a job.", "This position requires a teaching qualification."],
      ["Qualified", "adjective", "malakali", "квалифицированный", "Having the necessary skills or certificates.", "We need a qualified accountant."],
      ["Skill", "noun", "ko‘nikma", "навык", "The ability to do something well.", "Communication is an important skill."],
      ["Expertise", "noun", "mutaxassislik mahorati", "экспертные знания", "Special knowledge or skill in a particular area.", "She has expertise in marketing."],
      ["Experience", "noun", "tajriba", "опыт", "Knowledge or ability gained through practice.", "Previous experience is preferred."],
      ["Internship", "noun", "amaliyot", "стажировка", "A temporary period of practical work experience.", "I applied for a summer internship."],
      ["Recruitment", "noun", "ishga qabul qilish", "набор персонала", "The process of finding and hiring employees.", "Recruitment takes several weeks."],
      ["Recruit", "verb", "ishga yollamoq", "нанимать", "To find and employ new workers.", "The company plans to recruit graduates."],
      ["Applicant", "noun", "arizachi", "кандидат", "A person who formally requests a job or position.", "Each applicant completed an interview."],
      ["Candidate", "noun", "nomzod", "кандидат", "A person being considered for a position.", "The candidate answered confidently."],
      ["Interview", "noun", "suhbat", "собеседование", "A formal meeting to assess someone's suitability for a job.", "She prepared for the interview."],
      ["Vacancy", "noun", "bo‘sh ish o‘rni", "вакансия", "A job that is available to be filled.", "There is a vacancy in the sales department."],
      ["Salary", "noun", "maosh", "зарплата", "A fixed amount of money paid regularly for work.", "The position offers a competitive salary."],
      ["Wage", "noun", "ish haqi", "заработная плата", "Money paid for work, often calculated hourly or daily.", "Workers demanded higher wages."],
      ["Income", "noun", "daromad", "доход", "Money received from work or other sources.", "Their household income increased."],
      ["Bonus", "noun", "mukofot puli", "премия", "Extra money given for good performance.", "Employees received an annual bonus."],
      ["Promotion", "noun", "lavozim ko‘tarilishi", "повышение", "Movement to a more senior position.", "He received a promotion last month."],
      ["Resign", "verb", "iste'foga chiqmoq", "увольняться", "To officially leave a job.", "She decided to resign from her position."],
      ["Retire", "verb", "nafaqaga chiqmoq", "выходить на пенсию", "To stop working, usually because of age.", "My grandfather plans to retire soon."],
      ["Retirement", "noun", "nafaqaga chiqish", "выход на пенсию", "The period of life after someone stops working.", "They are saving money for retirement."],
      ["Workload", "noun", "ish hajmi", "рабочая нагрузка", "The amount of work someone has to complete.", "My workload increased this week."],
      ["Deadline", "noun", "oxirgi muddat", "крайний срок", "The latest time by which something must be completed.", "We must meet the deadline."],
      ["Productivity", "noun", "unumdorlik", "производительность", "The amount of useful work completed in a period.", "Good planning improves productivity."],
      ["Productive", "adjective", "unumli", "продуктивный", "Achieving a useful amount of work.", "It was a productive meeting."],
      ["Performance", "noun", "samaradorlik", "результативность", "How well someone carries out a task.", "The manager evaluated staff performance."],
      ["Professional", "adjective", "professional", "профессиональный", "Showing the standards and behaviour expected at work.", "She maintained a professional attitude."],
      ["Professionalism", "noun", "professionallik", "профессионализм", "The skill and behaviour expected from a professional.", "Professionalism builds trust."],
      ["Leadership", "noun", "yetakchilik", "лидерство", "The ability to guide or manage others.", "Effective leadership improves teamwork."],
      ["Management", "noun", "boshqaruv", "управление", "The process of organising and controlling work.", "Good management is essential."],
      ["Managerial", "adjective", "boshqaruvga oid", "управленческий", "Related to managing people or organisations.", "She has managerial responsibilities."],
      ["Entrepreneur", "noun", "tadbirkor", "предприниматель", "A person who starts and develops a business.", "The entrepreneur launched a new company."],
      ["Entrepreneurship", "noun", "tadbirkorlik", "предпринимательство", "The activity of starting and running businesses.", "Entrepreneurship can create jobs."],
      ["Enterprise", "noun", "korxona", "предприятие", "A business or organisation.", "The enterprise expanded internationally."],
      ["Investment", "noun", "investitsiya", "инвестиция", "Money or resources put into something for future benefit.", "The project requires significant investment."],
      ["Investor", "noun", "investor", "инвестор", "A person or organisation that invests money.", "The investor supported the startup."],
      ["Profit", "noun", "foyda", "прибыль", "Money remaining after costs are paid.", "The business made a profit."],
      ["Revenue", "noun", "tushum", "выручка", "Money a business receives from its activities.", "Annual revenue increased."],
      ["Expenditure", "noun", "xarajat", "расходы", "Money spent by a person or organisation.", "The company reduced unnecessary expenditure."],
      ["Budget", "noun", "byudjet", "бюджет", "A plan for income and spending.", "We need to manage our budget."],
      ["Strategy", "noun", "strategiya", "стратегия", "A plan designed to achieve a particular goal.", "The company developed a marketing strategy."],
      ["Negotiation", "noun", "muzokara", "переговоры", "A discussion aimed at reaching an agreement.", "The negotiation lasted two hours."]
    ]
  }
];

preAdvancedSetsPart3.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 150 words loaded.");
const preAdvancedSetsPart4 = [
  {
    name: "Government, Politics and Society",
    words: [
      ["Government", "noun", "hukumat", "правительство", "The group responsible for governing a country.", "The government introduced new policies."],
      ["Govern", "verb", "boshqarmoq", "управлять", "To control or rule a country or organisation.", "The country is governed by elected representatives."],
      ["Governance", "noun", "boshqaruv", "управление", "The process of making and implementing decisions.", "Good governance promotes public trust."],
      ["Policy", "noun", "siyosat", "политика", "An official plan or set of principles.", "The government introduced an education policy."],
      ["Political", "adjective", "siyosiy", "политический", "Related to government or public affairs.", "Political decisions affect society."],
      ["Politician", "noun", "siyosatchi", "политик", "A person involved in politics.", "The politician addressed the public."],
      ["Politics", "noun", "siyosat", "политика", "Activities connected with governing a country.", "Young people are becoming interested in politics."],
      ["Election", "noun", "saylov", "выборы", "A process in which people vote for representatives.", "The election attracted public attention."],
      ["Elect", "verb", "saylamoq", "избирать", "To choose someone through voting.", "Citizens elect their representatives."],
      ["Voter", "noun", "saylovchi", "избиратель", "A person who has the right to vote.", "Every eligible voter can participate."],
      ["Democracy", "noun", "demokratiya", "демократия", "A system in which people participate in choosing their government.", "Democracy depends on public participation."],
      ["Democratic", "adjective", "demokratik", "демократический", "Based on democratic principles.", "The country introduced democratic reforms."],
      ["Constitution", "noun", "konstitutsiya", "конституция", "The basic legal document governing a country.", "The constitution protects fundamental rights."],
      ["Legislation", "noun", "qonunchilik", "законодательство", "Laws considered or created by a government.", "New legislation was introduced."],
      ["Legislative", "adjective", "qonunchilikka oid", "законодательный", "Related to making laws.", "The legislative process can be complex."],
      ["Regulation", "noun", "qoida", "правило; регулирование", "An official rule controlling an activity.", "The industry follows strict regulations."],
      ["Regulate", "verb", "tartibga solmoq", "регулировать", "To control something through rules.", "Authorities regulate financial institutions."],
      ["Authority", "noun", "hokimiyat", "власть", "The power or right to make decisions.", "Local authorities improved public transport."],
      ["Administration", "noun", "ma'muriyat", "администрация", "The management of public affairs or an organisation.", "The administration announced its plans."],
      ["Minister", "noun", "vazir", "министр", "A senior government official responsible for a department.", "The minister discussed education reforms."],
      ["Parliament", "noun", "parlament", "парламент", "The institution responsible for making laws.", "Parliament debated the proposed changes."],
      ["Representative", "noun", "vakil", "представитель", "Someone chosen to speak or act for others.", "The representative attended the meeting."],
      ["Citizenship", "noun", "fuqarolik", "гражданство", "The legal status of belonging to a country.", "Citizenship comes with certain responsibilities."],
      ["Citizen", "noun", "fuqaro", "гражданин", "A legally recognised member of a country.", "Every citizen should understand their rights."],
      ["Civil rights", "noun", "fuqarolik huquqlari", "гражданские права", "Basic rights and freedoms protected by law.", "Civil rights must be respected."],
      ["Human rights", "noun", "inson huquqlari", "права человека", "Basic rights belonging to every person.", "Human rights are recognised internationally."],
      ["Equality", "noun", "tenglik", "равенство", "The condition of having equal rights and opportunities.", "Education can promote equality."],
      ["Equal", "adjective", "teng", "равный", "The same in value, status or opportunity.", "Everyone deserves equal opportunities."],
      ["Inequality", "noun", "tengsizlik", "неравенство", "An unfair difference in opportunities or treatment.", "Income inequality remains a concern."],
      ["Justice", "noun", "adolat", "справедливость", "Fair treatment according to law and morality.", "Justice should apply to everyone."],
      ["Legal", "adjective", "qonuniy", "законный", "Allowed or recognised by law.", "The organisation provides legal support."],
      ["Illegal", "adjective", "noqonuniy", "незаконный", "Against the law.", "Illegal activities can damage communities."],
      ["Judicial", "adjective", "sudga oid", "судебный", "Related to courts and the administration of justice.", "Judicial independence is important."],
      ["Court", "noun", "sud", "суд", "An institution where legal cases are considered.", "The court examined the evidence."],
      ["Judge", "noun", "sudya", "судья", "A person who makes decisions in legal cases.", "The judge listened to both sides."],
      ["Crime", "noun", "jinoyat", "преступление", "An action that breaks the law.", "Crime prevention requires cooperation."],
      ["Criminal", "noun", "jinoyatchi", "преступник", "A person who has committed a crime.", "The criminal was brought before the court."],
      ["Corruption", "noun", "korrupsiya", "коррупция", "Dishonest behaviour involving the abuse of power.", "Corruption weakens public institutions."],
      ["Transparency", "noun", "shaffoflik", "прозрачность", "Openness and clarity in decisions and activities.", "Transparency builds confidence in government."],
      ["Accountability", "noun", "javobgarlik", "подотчётность", "The responsibility to explain and accept the results of actions.", "Public accountability is essential."],
      ["Responsibility", "noun", "mas'uliyat", "ответственность", "A duty to deal with something properly.", "Protecting public spaces is a shared responsibility."],
      ["Public", "adjective", "jamoatga oid", "общественный", "Related to ordinary people or the community.", "Public services should be accessible."],
      ["Public opinion", "noun", "jamoatchilik fikri", "общественное мнение", "The views held by people about an issue.", "Public opinion influenced the debate."],
      ["Public services", "noun", "davlat xizmatlari", "общественные услуги", "Services provided for the benefit of society.", "Public services require sufficient funding."],
      ["Welfare", "noun", "farovonlik", "благосостояние", "The health, happiness and living conditions of people.", "Social welfare supports vulnerable families."],
      ["Poverty", "noun", "qashshoqlik", "бедность", "The condition of having very little money or resources.", "Education can help reduce poverty."],
      ["Wealth", "noun", "boylik", "богатство", "A large amount of money or valuable possessions.", "Wealth is not always equally distributed."],
      ["Social class", "noun", "ijtimoiy tabaqa", "социальный класс", "A group of people with a similar economic or social position.", "Social class can influence opportunities."],
      ["Community", "noun", "hamjamiyat", "сообщество", "A group of people living in or sharing an area or interest.", "The community organised a volunteer project."],
      ["Reform", "noun", "islohot", "реформа", "A change intended to improve a system.", "Education reform requires careful planning."]
    ]
  }
];

preAdvancedSetsPart4.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 200 words loaded.");
const preAdvancedSetsPart5 = [
  {
    name: "Education and Academic Research",
    words: [
      ["Academic", "adjective", "akademik", "академический", "Related to education, learning or research.", "She has strong academic interests."],
      ["Academically", "adverb", "akademik jihatdan", "академически", "In a way connected with education or study.", "He performs well academically."],
      ["Academia", "noun", "akademik soha", "академическая среда", "The world of universities, teaching and research.", "She hopes to build a career in academia."],
      ["Curriculum", "noun", "o‘quv dasturi", "учебная программа", "The subjects and content taught in an educational institution.", "The school revised its curriculum."],
      ["Syllabus", "noun", "fan dasturi", "программа курса", "A document outlining what a course will cover.", "The teacher shared the course syllabus."],
      ["Pedagogy", "noun", "pedagogika", "педагогика", "The methods and principles of teaching.", "Modern pedagogy encourages active learning."],
      ["Pedagogical", "adjective", "pedagogik", "педагогический", "Related to teaching methods and education.", "The university introduced new pedagogical methods."],
      ["Literacy", "noun", "savodxonlik", "грамотность", "The ability to read and write effectively.", "Literacy is essential for social development."],
      ["Numeracy", "noun", "hisoblash savodxonligi", "математическая грамотность", "The ability to understand and use numbers.", "Numeracy skills are useful in everyday life."],
      ["Competence", "noun", "layoqat", "компетентность", "The ability to do something successfully.", "Communication competence is important."],
      ["Competent", "adjective", "layoqatli", "компетентный", "Having enough ability or knowledge to do something.", "She is a competent researcher."],
      ["Proficiency", "noun", "mukammal bilish", "владение", "A high level of skill in a particular activity.", "Language proficiency improves through practice."],
      ["Proficient", "adjective", "mohir", "владеющий в совершенстве", "Skilled and experienced in something.", "He is proficient in three languages."],
      ["Fluency", "noun", "ravonlik", "беглость", "The ability to speak or write smoothly and easily.", "Regular practice improves fluency."],
      ["Comprehension", "noun", "tushunish", "понимание", "The ability to understand information.", "Reading comprehension requires concentration."],
      ["Interpretation", "noun", "talqin", "интерпретация", "An explanation of the meaning of something.", "The student's interpretation was interesting."],
      ["Analyse", "verb", "tahlil qilmoq", "анализировать", "To examine something carefully in detail.", "Researchers analyse information before drawing conclusions."],
      ["Analysis", "noun", "tahlil", "анализ", "A detailed examination of something.", "The analysis revealed several important findings."],
      ["Analytical", "adjective", "tahliliy", "аналитический", "Using logical examination and reasoning.", "Analytical skills are valuable in research."],
      ["Evaluate", "verb", "baholamoq", "оценивать", "To judge the quality or value of something.", "Students evaluate different arguments."],
      ["Evaluation", "noun", "baholash", "оценка", "The process of judging quality or effectiveness.", "The evaluation identified areas for improvement."],
      ["Assessment", "noun", "baholash", "оценивание", "The process of measuring knowledge or ability.", "The assessment includes a written examination."],
      ["Assess", "verb", "baholamoq", "оценивать", "To examine or judge the quality of something.", "Teachers assess students' progress."],
      ["Examination", "noun", "imtihon", "экзамен", "A formal test of knowledge or ability.", "The final examination takes place in June."],
      ["Academic achievement", "noun", "akademik yutuq", "академическое достижение", "Success in education or learning.", "Her academic achievement impressed the teachers."],
      ["Achievement", "noun", "yutuq", "достижение", "Something successfully completed through effort.", "Graduating from university was a major achievement."],
      ["Attainment", "noun", "erishilgan daraja", "достижение уровня", "The achievement of a particular level or standard.", "Educational attainment varies between regions."],
      ["Scholarship", "noun", "stipendiya", "стипендия", "Financial support awarded to help someone study.", "She received a university scholarship."],
      ["Tuition", "noun", "o‘qish to‘lovi", "плата за обучение", "Money paid for teaching or education.", "Tuition costs have increased."],
      ["Undergraduate", "noun", "bakalavr talabasi", "студент бакалавриата", "A university student studying for a first degree.", "He is an undergraduate student."],
      ["Postgraduate", "noun", "magistratura yoki doktorantura talabasi", "студент магистратуры или аспирантуры", "A student who has completed a first university degree.", "She plans to pursue postgraduate studies."],
      ["Thesis", "noun", "ilmiy ish", "тезис; диссертация", "A long piece of academic writing based on research.", "His thesis focuses on international relations."],
      ["Dissertation", "noun", "dissertatsiya", "диссертация", "A substantial academic research project.", "The dissertation took a year to complete."],
      ["Research", "noun", "tadqiqot", "исследование", "A systematic investigation into a subject.", "The research examined educational inequality."],
      ["Researcher", "noun", "tadqiqotchi", "исследователь", "A person who carries out research.", "The researcher published a new report."],
      ["Research-based", "adjective", "tadqiqotga asoslangan", "основанный на исследованиях", "Developed using findings from systematic investigation.", "The course uses research-based teaching methods."],
      ["Methodology", "noun", "tadqiqot metodologiyasi", "методология", "The system of methods used in research.", "The methodology was explained in the introduction."],
      ["Methodological", "adjective", "metodologik", "методологический", "Related to research methods and procedures.", "The paper discusses methodological limitations."],
      ["Hypothesis", "noun", "ilmiy taxmin", "гипотеза", "An idea that can be tested through investigation.", "The experiment tested the hypothesis."],
      ["Hypothetical", "adjective", "taxminiy", "гипотетический", "Based on a suggested situation rather than known facts.", "The lecturer presented a hypothetical example."],
      ["Evidence", "noun", "dalil", "доказательство", "Information that supports a claim or conclusion.", "The argument is supported by evidence."],
      ["Empirical", "adjective", "tajribaga asoslangan", "эмпирический", "Based on observation or experiment.", "The study provides empirical evidence."],
      ["Quantitative", "adjective", "miqdoriy", "количественный", "Related to information expressed in numbers.", "The researchers collected quantitative data."],
      ["Qualitative", "adjective", "sifatga oid", "качественный", "Related to qualities or characteristics rather than numbers.", "The project used qualitative interviews."],
      ["Survey", "noun", "so‘rovnoma", "опрос", "A method of collecting information from a group of people.", "The survey included 500 participants."],
      ["Questionnaire", "noun", "savolnoma", "анкета", "A written set of questions used to collect information.", "Participants completed an online questionnaire."],
      ["Participant", "noun", "ishtirokchi", "участник", "A person who takes part in an activity or study.", "Each participant gave informed consent."],
      ["Findings", "noun", "tadqiqot natijalari", "результаты исследования", "Information discovered through research or investigation.", "The findings were published last week."],
      ["Conclusion", "noun", "xulosa", "вывод", "A final judgement based on available information.", "The conclusion summarises the main findings."]
    ]
  }
];

preAdvancedSetsPart5.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 250 words loaded.");
const preAdvancedSetsPart6 = [
  {
    name: "Health, Medicine and Lifestyle",
    words: [
      ["Healthcare", "noun", "sog‘liqni saqlash", "здравоохранение", "The services provided to maintain or improve people's health.", "Access to healthcare should be affordable."],
      ["Healthcare system", "noun", "sog‘liqni saqlash tizimi", "система здравоохранения", "The organisations and services responsible for medical care.", "The healthcare system needs more investment."],
      ["Medical", "adjective", "tibbiy", "медицинский", "Related to medicine or the treatment of illness.", "She received medical assistance."],
      ["Medical treatment", "noun", "tibbiy davolash", "медицинское лечение", "Care given to someone who is ill or injured.", "The patient received medical treatment."],
      ["Diagnosis", "noun", "tashxis", "диагноз", "The identification of an illness or medical condition.", "An accurate diagnosis is important."],
      ["Diagnose", "verb", "tashxis qo‘ymoq", "диагностировать", "To identify an illness or medical condition.", "Doctors diagnose illnesses using different tests."],
      ["Symptom", "noun", "alomat", "симптом", "A sign that someone may have an illness.", "A headache can be a symptom of illness."],
      ["Disease", "noun", "kasallik", "болезнь", "An illness that affects the body or mind.", "Some diseases can be prevented."],
      ["Infection", "noun", "infeksiya", "инфекция", "An illness caused by harmful microorganisms.", "The infection required medical attention."],
      ["Infectious", "adjective", "yuqumli", "инфекционный", "Able to spread from one person or organism to another.", "Some infectious diseases spread quickly."],
      ["Chronic", "adjective", "surunkali", "хронический", "Continuing for a long time or frequently returning.", "Chronic conditions may require ongoing care."],
      ["Acute", "adjective", "o‘tkir", "острый", "Severe or sudden in its development.", "The patient experienced acute pain."],
      ["Prevention", "noun", "oldini olish", "профилактика", "The act of stopping something harmful from happening.", "Prevention is better than treatment."],
      ["Preventive", "adjective", "profilaktik", "профилактический", "Intended to stop problems or illnesses before they occur.", "Preventive healthcare can improve quality of life."],
      ["Vaccination", "noun", "emlash", "вакцинация", "The process of receiving a vaccine to help prevent disease.", "Vaccination protects communities."],
      ["Immunity", "noun", "immunitet", "иммунитет", "The body's ability to resist particular diseases.", "Immunity helps protect the body."],
      ["Immune system", "noun", "immun tizimi", "иммунная система", "The body's system for defending against illness.", "Sleep supports the immune system."],
      ["Nutrition", "noun", "ovqatlanish", "питание", "The process of obtaining food needed for health and growth.", "Good nutrition supports development."],
      ["Nutritional", "adjective", "oziqaviy", "питательный", "Related to the nutrients contained in food.", "The report examined nutritional value."],
      ["Nutrient", "noun", "ozuqa moddasi", "питательное вещество", "A substance needed by the body to function and grow.", "Vegetables contain important nutrients."],
      ["Balanced diet", "noun", "muvozanatli ovqatlanish", "сбалансированное питание", "Eating a variety of foods that provide necessary nutrients.", "A balanced diet supports general health."],
      ["Physical activity", "noun", "jismoniy faollik", "физическая активность", "Movement that uses energy and involves the body.", "Regular physical activity benefits health."],
      ["Sedentary", "adjective", "kamharakat", "малоподвижный", "Involving a lot of sitting and little physical activity.", "A sedentary lifestyle may affect health."],
      ["Lifestyle", "noun", "turmush tarzi", "образ жизни", "The way a person lives and makes everyday choices.", "A healthy lifestyle includes sufficient rest."],
      ["Well-being", "noun", "farovonlik", "благополучие", "The state of being healthy, comfortable and happy.", "Education can support students' well-being."],
      ["Mental health", "noun", "ruhiy salomatlik", "психическое здоровье", "A person's emotional and psychological well-being.", "Mental health deserves attention."],
      ["Physical health", "noun", "jismoniy salomatlik", "физическое здоровье", "The condition of a person's body.", "Physical health is influenced by daily habits."],
      ["Stress", "noun", "stress", "стресс", "Mental or emotional pressure caused by difficult situations.", "Examinations can create stress."],
      ["Stressful", "adjective", "stressli", "стрессовый", "Causing mental or emotional pressure.", "Moving to a new city can be stressful."],
      ["Anxiety", "noun", "xavotir", "тревога", "A feeling of worry or nervousness.", "Uncertainty can increase anxiety."],
      ["Wellness", "noun", "salomatlik va farovonlik", "здоровье и благополучие", "The general condition of being healthy.", "The school promotes student wellness."],
      ["Fatigue", "noun", "charchoq", "усталость", "Extreme tiredness or lack of energy.", "Lack of sleep can cause fatigue."],
      ["Exhaustion", "noun", "holdan toyish", "истощение", "A state of extreme physical or mental tiredness.", "Continuous work may lead to exhaustion."],
      ["Recovery", "noun", "tiklanish", "восстановление", "The process of becoming healthy or strong again.", "Rest is important during recovery."],
      ["Recover", "verb", "tiklanmoq", "восстанавливаться", "To return to a healthy or normal condition.", "Most patients recover with appropriate care."],
      ["Therapy", "noun", "terapiya", "терапия", "Treatment intended to improve a person's health.", "The patient received physical therapy."],
      ["Therapeutic", "adjective", "davolovchi", "терапевтический", "Helping to improve physical or mental health.", "Music can have therapeutic benefits."],
      ["Medication", "noun", "dori", "лекарство", "A substance used to treat or prevent illness.", "The doctor explained the medication."],
      ["Prescription", "noun", "retsept", "рецепт", "An official instruction from a medical professional for medicine.", "The pharmacy checked the prescription."],
      ["Side effect", "noun", "nojo‘ya ta'sir", "побочный эффект", "An additional effect of a medicine or treatment.", "The doctor explained possible side effects."],
      ["Dosage", "noun", "doza", "дозировка", "The amount of medicine that should be taken.", "Follow the dosage instructions provided."],
      ["Clinical", "adjective", "klinik", "клинический", "Related to the observation and treatment of patients.", "The medicine underwent clinical testing."],
      ["Clinical trial", "noun", "klinik sinov", "клиническое испытание", "A research study that tests medical treatments in people.", "The clinical trial involved several hospitals."],
      ["Public health", "noun", "jamoat salomatligi", "общественное здоровье", "The protection and improvement of health across communities.", "Clean water is essential for public health."],
      ["Life expectancy", "noun", "kutilayotgan umr davomiyligi", "ожидаемая продолжительность жизни", "The average number of years a person is expected to live.", "Life expectancy has increased in many countries."],
      ["Mortality", "noun", "o‘lim darajasi", "смертность", "The occurrence or rate of death in a population.", "Researchers examined child mortality rates."],
      ["Outbreak", "noun", "kasallik tarqalishi", "вспышка заболевания", "A sudden increase in cases of a disease.", "The outbreak required a public health response."],
      ["Epidemic", "noun", "epidemiya", "эпидемия", "A disease spreading rapidly among people in a particular area.", "The epidemic affected several regions."],
      ["Pandemic", "noun", "pandemiya", "пандемия", "A disease outbreak that spreads across many countries or continents.", "The pandemic affected global healthcare."]
    ]
  }
];

preAdvancedSetsPart6.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 300 words loaded.");
const preAdvancedSetsPart7 = [
  {
    name: "Media, Communication and Journalism",
    words: [
      ["Journalism", "noun", "Jurnalistika", "Журналистика", "The activity of collecting and reporting news.", "Journalism plays an important role in modern society."],
      ["Journalist", "noun", "Jurnalist", "Журналист", "A person who reports news.", "The journalist interviewed several witnesses."],
      ["Broadcast", "verb/noun", "Efirga uzatmoq; eshittirish", "Транслировать; передача", "To transmit information through television or radio.", "The interview was broadcast worldwide."],
      ["Broadcasting", "noun", "Efirga uzatish", "Вещание", "The transmission of programmes by radio or television.", "Digital broadcasting has become increasingly popular."],
      ["Headline", "noun", "Sarlavha", "Заголовок", "The title of a newspaper or news article.", "The headline attracted many readers."],
      ["Coverage", "noun", "Yoritish; qamrov", "Освещение; охват", "The reporting of a particular event or subject.", "The election received extensive media coverage."],
      ["Editorial", "noun/adjective", "Tahririy maqola; tahririyatga oid", "Редакционная статья; редакционный", "An article expressing a publication's opinion.", "The newspaper published an editorial on education."],
      ["Correspondent", "noun", "Muxbir", "Корреспондент", "A journalist who reports from a particular location.", "The foreign correspondent reported from Europe."],
      ["Press conference", "noun", "Matbuot anjumani", "Пресс-конференция", "A meeting where information is given to journalists.", "The minister held a press conference."],
      ["Publicity", "noun", "Ommaviy e'tibor; reklama", "Огласка; реклама", "Attention given to someone or something by the media.", "The campaign received considerable publicity."],
      ["Censorship", "noun", "Senzura", "Цензура", "The control of information that people can access.", "Censorship can restrict freedom of expression."],
      ["Censor", "verb/noun", "Senzura qilmoq; senzura qiluvchi", "Цензурировать; цензор", "To examine and remove information considered unacceptable.", "Some governments censor online content."],
      ["Propaganda", "noun", "Targ‘ibot", "Пропаганда", "Information designed to influence public opinion.", "Citizens should learn to recognise propaganda."],
      ["Misinformation", "noun", "Noto‘g‘ri ma'lumot", "Дезинформация; ложная информация", "False information spread without necessarily intending harm.", "Misinformation can spread rapidly online."],
      ["Disinformation", "noun", "Ataylab tarqatilgan yolg‘on ma'lumot", "Дезинформация", "False information deliberately spread to deceive people.", "Disinformation may influence public debates."],
      ["Credibility", "noun", "Ishonchlilik", "Достоверность; доверие", "The quality of being trusted and believed.", "Reliable sources improve a newspaper's credibility."],
      ["Credible", "adjective", "Ishonchli", "Достоверный; заслуживающий доверия", "Believable and worthy of trust.", "The article provides credible evidence."],
      ["Reliable source", "noun", "Ishonchli manba", "Надёжный источник", "A source that provides accurate information.", "Researchers should use reliable sources."],
      ["Fact-checking", "noun", "Faktlarni tekshirish", "Проверка фактов", "The process of verifying whether information is accurate.", "Fact-checking helps prevent the spread of false claims."],
      ["Verify", "verb", "Tasdiqlamoq; tekshirmoq", "Проверять; подтверждать", "To establish that information is true or accurate.", "Always verify information before sharing it."],
      ["Rumour", "noun", "Mish-mish", "Слух", "Information that may not be true and is spread informally.", "A rumour spread throughout the school."],
      ["Controversy", "noun", "Bahsli masala; munozara", "Спор; противоречие", "Public disagreement about an issue.", "The article caused considerable controversy."],
      ["Controversial", "adjective", "Bahs-munozarali", "Спорный", "Causing strong public disagreement.", "The documentary addressed a controversial subject."],
      ["Public opinion", "noun", "Jamoatchilik fikri", "Общественное мнение", "The views held by a large group of people.", "Social media can influence public opinion."],
      ["Audience", "noun", "Tomoshabinlar; auditoriya", "Аудитория", "The people who watch, read or listen to something.", "The programme attracted a large audience."],
      ["Viewership", "noun", "Tomoshabinlar soni", "Количество зрителей", "The number of people who watch a programme.", "The show's viewership increased significantly."],
      ["Readership", "noun", "O‘quvchilar auditoriyasi", "Читательская аудитория", "The people who read a publication.", "The newspaper has a growing readership."],
      ["Subscription", "noun", "Obuna", "Подписка", "An arrangement to receive a publication or service regularly.", "The magazine offers an annual subscription."],
      ["Subscriber", "noun", "Obunachi", "Подписчик", "A person who pays to receive a service or publication.", "The channel gained thousands of subscribers."],
      ["Platform", "noun", "Platforma", "Платформа", "A digital service where people share or access content.", "The platform allows users to publish videos."],
      ["Content creator", "noun", "Kontent yaratuvchi", "Создатель контента", "A person who produces material for digital platforms.", "Content creators often communicate with their audiences."],
      ["Influencer", "noun", "Ijtimoiy tarmoq ta'sir ko‘rsatuvchisi", "Инфлюенсер", "A person who influences others through online platforms.", "Influencers can shape consumer preferences."],
      ["Viral", "adjective", "Tez ommalashadigan", "Вирусный; быстро распространяющийся", "Becoming popular or widely shared very quickly.", "The video went viral overnight."],
      ["Algorithm", "noun", "Algoritm", "Алгоритм", "A set of rules used by a computer to process information.", "Social media algorithms recommend content."],
      ["Engagement", "noun", "Faollik; jalb etilish", "Вовлечённость", "The level of interaction with online content.", "The post received high audience engagement."],
      ["Interaction", "noun", "O‘zaro aloqa", "Взаимодействие", "Communication or activity between people or systems.", "Online interaction has changed communication."],
      ["Commentary", "noun", "Sharh; izoh", "Комментарий; обзор", "Opinions or explanations about an event or subject.", "The expert provided political commentary."],
      ["Documentary", "noun", "Hujjatli film", "Документальный фильм", "A film or programme presenting factual information.", "We watched a documentary about climate change."],
      ["Publication", "noun", "Nashr", "Публикация; издание", "A book, magazine or other published material.", "The research appeared in an academic publication."],
      ["Publisher", "noun", "Nashriyotchi", "Издатель", "A person or company that produces publications.", "The publisher released a new edition."],
      ["Press release", "noun", "Matbuot bayonoti", "Пресс-релиз", "An official statement given to the media.", "The organisation issued a press release."],
      ["Exclusive", "adjective/noun", "Eksklyuziv; maxsus", "Эксклюзивный; эксклюзив", "Available to or reported by only one source.", "The journalist secured an exclusive interview."],
      ["Investigative journalism", "noun", "Surishtiruv jurnalistikasi", "Журналистское расследование", "Journalism that examines hidden or complex issues.", "Investigative journalism can expose corruption."],
      ["Privacy", "noun", "Shaxsiy hayot daxlsizligi", "Конфиденциальность; частная жизнь", "The right to keep personal information private.", "People are increasingly concerned about online privacy."],
      ["Defamation", "noun", "Tuhmat; obro‘sizlantirish", "Клевета; диффамация", "A false statement that damages someone's reputation.", "Journalists must avoid defamation."],
      ["Stereotype", "noun", "Qolip fikr", "Стереотип", "A fixed and oversimplified idea about a group.", "The article challenged common stereotypes."],
      ["Bias", "noun", "Bir tomonlama qarash", "Предвзятость", "An unfair preference for or against something.", "Readers should recognise bias in news reports."],
      ["Biased", "adjective", "Bir tomonlama; xolis bo‘lmagan", "Предвзятый", "Showing unfair support for one side.", "The report appeared biased."],
      ["Objective", "adjective", "Xolis; obyektiv", "Объективный", "Based on facts rather than personal feelings.", "Journalists should aim to provide objective reporting."],
      ["Sensationalism", "noun", "Shov-shuvga asoslangan yoritish", "Сенсационность", "The use of shocking information to attract attention.", "Sensationalism can reduce the quality of journalism."]
    ]
  }
];

preAdvancedSetsPart7.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 350 words loaded.");
const preAdvancedSetsPart8 = [
  {
    name: "Travel and Globalisation",
    words: [
      ["Globalisation", "noun", "Globallashuv", "Глобализация", "The increasing connection between countries worldwide.", "Globalisation has transformed international trade."],
      ["Global", "adjective", "Global; butun dunyoga oid", "Глобальный", "Relating to the whole world.", "Climate change is a global concern."],
      ["International", "adjective", "Xalqaro", "Международный", "Involving two or more countries.", "International cooperation is essential."],
      ["Domestic", "adjective", "Ichki; mamlakat ichidagi", "Внутренний", "Relating to one country rather than other countries.", "Domestic tourism supports local businesses."],
      ["Overseas", "adjective/adverb", "Xorijdagi; xorijga", "Зарубежный; за границей", "In or to a foreign country.", "Many students pursue overseas education."],
      ["Migration", "noun", "Migratsiya; ko‘chish", "Миграция", "The movement of people from one place to another.", "Migration can affect population growth."],
      ["Migrate", "verb", "Ko‘chib o‘tmoq", "Мигрировать; переселяться", "To move to another region or country.", "Many families migrate for employment."],
      ["Immigration", "noun", "Immigratsiya", "Иммиграция", "The process of entering another country to live there.", "Immigration contributes to cultural diversity."],
      ["Emigration", "noun", "Emigratsiya", "Эмиграция", "The act of leaving one's country to live elsewhere.", "Emigration may affect a country's workforce."],
      ["Immigrant", "noun", "Immigrant; ko‘chib kelgan shaxs", "Иммигрант", "A person who moves to another country to live.", "The city has welcomed many immigrants."],
      ["Emigrant", "noun", "Emigrant; ko‘chib ketgan shaxs", "Эмигрант", "A person who leaves their country to live elsewhere.", "The emigrant settled in another country."],
      ["Refugee", "noun", "Qochoq; qochqin", "Беженец", "A person forced to leave their country for safety.", "Refugees may need international assistance."],
      ["Displacement", "noun", "Majburiy ko‘chish", "Перемещение; вынужденное переселение", "The forced movement of people from their homes.", "Conflict can cause large-scale displacement."],
      ["Urbanisation", "noun", "Urbanizatsiya; shaharlashuv", "Урбанизация", "The growth of towns and cities.", "Urbanisation creates new economic opportunities."],
      ["Infrastructure", "noun", "Infratuzilma", "Инфраструктура", "The basic systems and facilities of a country or area.", "Tourism depends on reliable infrastructure."],
      ["Destination", "noun", "Manzil; sayohat joyi", "Место назначения", "A place that someone travels to.", "Samarkand is a popular tourist destination."],
      ["Tourism", "noun", "Turizm", "Туризм", "Travel for leisure or business.", "Tourism provides income for local communities."],
      ["Tourist attraction", "noun", "Sayyohlik maskani", "Туристическая достопримечательность", "A place that visitors are interested in seeing.", "The historic square is a major tourist attraction."],
      ["Hospitality", "noun", "Mehmondo‘stlik", "Гостеприимство", "Friendly treatment of guests and visitors.", "Hospitality is an important part of tourism."],
      ["Accommodation", "noun", "Turar joy", "Жильё; размещение", "A place where someone stays temporarily.", "Affordable accommodation attracts more visitors."],
      ["Itinerary", "noun", "Sayohat rejasi", "Маршрут; план поездки", "A planned route or schedule for a journey.", "We prepared a detailed travel itinerary."],
      ["Excursion", "noun", "Qisqa sayohat; ekskursiya", "Экскурсия", "A short journey made for pleasure or education.", "The students went on an excursion."],
      ["Pilgrimage", "noun", "Ziyorat", "Паломничество", "A journey to a place of religious or personal importance.", "The city attracts visitors on pilgrimage."],
      ["Landmark", "noun", "Mashhur tarixiy joy", "Достопримечательность; ориентир", "A well-known building or feature of a place.", "The monument is a famous local landmark."],
      ["Heritage", "noun", "Madaniy meros", "Наследие", "Traditions and features passed down from previous generations.", "The country protects its cultural heritage."],
      ["Cultural exchange", "noun", "Madaniy almashinuv", "Культурный обмен", "The sharing of traditions and ideas between cultures.", "Student programmes encourage cultural exchange."],
      ["Cultural diversity", "noun", "Madaniy xilma-xillik", "Культурное разнообразие", "The presence of different cultures in one society.", "Cultural diversity can enrich communities."],
      ["Multicultural", "adjective", "Ko‘p madaniyatli", "Мультикультурный", "Including people from different cultural backgrounds.", "London is a multicultural city."],
      ["Integration", "noun", "Integratsiya; uyg‘unlashuv", "Интеграция", "The process of becoming part of a larger group or society.", "Successful integration requires mutual understanding."],
      ["Integrate", "verb", "Birlashtirmoq; uyg‘unlashtirmoq", "Интегрировать; объединять", "To combine or become part of a group.", "Schools help newcomers integrate into society."],
      ["Assimilation", "noun", "Madaniy singish", "Ассимиляция", "The process of adopting another group's culture.", "Assimilation can change traditional identities."],
      ["Cross-cultural", "adjective", "Madaniyatlararo", "Межкультурный", "Involving different cultures.", "Cross-cultural communication requires sensitivity."],
      ["Language barrier", "noun", "Til to‘sig‘i", "Языковой барьер", "A difficulty caused by not sharing a language.", "Language barriers can complicate international travel."],
      ["Communication gap", "noun", "Aloqa uzilishi; tushunmovchilik", "Коммуникационный разрыв", "A lack of effective communication between people.", "A communication gap can cause misunderstandings."],
      ["Expatriate", "noun/adjective", "Xorijda yashovchi shaxs", "Экспатриант", "A person living outside their native country.", "The expatriate community organised a cultural event."],
      ["Nomadic", "adjective", "Ko‘chmanchi", "Кочевой", "Moving from place to place rather than living permanently in one location.", "Some communities maintain nomadic traditions."],
      ["Rural", "adjective", "Qishloqqa oid", "Сельский", "Relating to the countryside.", "Rural areas may have fewer transport options."],
      ["Metropolitan", "adjective", "Yirik shaharga oid", "Столичный; городской", "Relating to a large city and its surrounding areas.", "Metropolitan regions often attract investment."],
      ["Transport network", "noun", "Transport tarmog‘i", "Транспортная сеть", "A system of connected transport routes.", "An efficient transport network supports tourism."],
      ["Accessibility", "noun", "Qulay foydalanish imkoniyati", "Доступность", "How easy it is to reach or use something.", "Improved accessibility benefits travellers."],
      ["Accessible", "adjective", "Foydalanish uchun qulay", "Доступный", "Easy to reach, enter or use.", "The museum is accessible by public transport."],
      ["Sustainable tourism", "noun", "Barqaror turizm", "Устойчивый туризм", "Tourism that considers environmental and social impacts.", "Sustainable tourism protects natural resources."],
      ["Ecotourism", "noun", "Ekoturizm", "Экологический туризм", "Tourism that focuses on nature and environmental responsibility.", "Ecotourism can support conservation projects."],
      ["Overcrowding", "noun", "Haddan tashqari gavjumlik", "Переполненность", "The presence of too many people in one place.", "Overcrowding can damage popular destinations."],
      ["Peak season", "noun", "Eng gavjum mavsum", "Пиковый сезон", "The period when travel demand is highest.", "Hotels are more expensive during peak season."],
      ["Off-season", "noun", "Sayyohlik mavsumidan tashqari davr", "Несезон", "A period when fewer people travel to a destination.", "Travelling off-season can be more peaceful."],
      ["Travel restrictions", "noun", "Sayohat cheklovlari", "Ограничения на поездки", "Rules that limit people's ability to travel.", "Travel restrictions affected international tourism."],
      ["Visa requirement", "noun", "Viza talabi", "Визовое требование", "An official condition for entering a country.", "Travellers should check visa requirements in advance."],
      ["Cross-border", "adjective", "Chegaralararo", "Трансграничный", "Taking place between different countries or regions.", "Cross-border trade supports regional development."],
      ["Interconnected", "adjective", "O‘zaro bog‘langan", "Взаимосвязанный", "Connected with and affecting one another.", "Modern economies are highly interconnected."]
    ]
  }
];

preAdvancedSetsPart8.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 400 words loaded.");
const preAdvancedSetsPart9 = [
  {
    name: "Economy and Consumerism",
    words: [
      ["Economy", "noun", "Iqtisodiyot", "Экономика", "The system of production, trade and consumption in a country.", "A strong economy can create employment opportunities."],
      ["Economic", "adjective", "Iqtisodiy", "Экономический", "Relating to the economy.", "The country faces several economic challenges."],
      ["Economical", "adjective", "Tejamkor", "Экономичный", "Using money or resources carefully.", "Public transport is an economical way to travel."],
      ["Economics", "noun", "Iqtisodiyot fani", "Экономика как наука", "The study of how money and resources are used.", "She is studying economics at university."],
      ["Economic growth", "noun", "Iqtisodiy o‘sish", "Экономический рост", "An increase in the production of goods and services.", "Investment can contribute to economic growth."],
      ["Recession", "noun", "Iqtisodiy pasayish", "Рецессия", "A period when economic activity declines.", "The recession affected many small businesses."],
      ["Inflation", "noun", "Inflyatsiya", "Инфляция", "A general increase in prices over time.", "High inflation reduces purchasing power."],
      ["Deflation", "noun", "Deflyatsiya", "Дефляция", "A general decrease in prices over time.", "Deflation can discourage consumer spending."],
      ["Unemployment", "noun", "Ishsizlik", "Безработица", "The state of not having a job while seeking work.", "Youth unemployment remains a major concern."],
      ["Unemployed", "adjective", "Ishsiz", "Безработный", "Without a paid job.", "The programme supports unemployed people."],
      ["Employment", "noun", "Bandlik; ish bilan ta'minlanish", "Занятость; трудоустройство", "The condition of having paid work.", "Education can improve employment prospects."],
      ["Workforce", "noun", "Mehnat kuchi", "Рабочая сила", "The people who are available to work.", "The workforce needs new digital skills."],
      ["Productivity", "noun", "Mehnat unumdorligi", "Производительность", "The amount of work produced in a given period.", "Technology can improve workplace productivity."],
      ["Productive", "adjective", "Unumdor; samarali", "Продуктивный", "Achieving useful results.", "The meeting was highly productive."],
      ["Income", "noun", "Daromad", "Доход", "Money received from work or other sources.", "Household income affects living standards."],
      ["Disposable income", "noun", "Erkin sarflash mumkin bo‘lgan daromad", "Располагаемый доход", "Money available after essential expenses and taxes.", "Higher disposable income may increase consumer spending."],
      ["Expenditure", "noun", "Xarajat", "Расходы", "The money spent on goods and services.", "Government expenditure on education has increased."],
      ["Revenue", "noun", "Tushum; daromad", "Выручка; доход", "Money received by a business or government.", "Tourism generates revenue for local communities."],
      ["Profit", "noun", "Foyda", "Прибыль", "Money remaining after costs are paid.", "The company reported a higher profit."],
      ["Profitable", "adjective", "Foydali; daromadli", "Прибыльный", "Producing financial gain.", "The investment proved profitable."],
      ["Loss", "noun", "Zarar", "Убыток", "Money lost by a business or individual.", "The business experienced a financial loss."],
      ["Investment", "noun", "Investitsiya; sarmoya", "Инвестиция", "Money or resources used to generate future benefits.", "Investment in infrastructure supports development."],
      ["Investor", "noun", "Investor; sarmoyador", "Инвестор", "A person or organisation that invests money.", "The project attracted several investors."],
      ["Entrepreneur", "noun", "Tadbirkor", "Предприниматель", "A person who starts and manages a business.", "The entrepreneur launched an innovative company."],
      ["Entrepreneurship", "noun", "Tadbirkorlik", "Предпринимательство", "The activity of creating and managing businesses.", "Entrepreneurship can encourage innovation."],
      ["Enterprise", "noun", "Korxona; tadbirkorlik faoliyati", "Предприятие", "A business or organisation.", "Small enterprises play a vital economic role."],
      ["Consumer", "noun", "Iste'molchi", "Потребитель", "A person who buys or uses goods and services.", "Consumers increasingly prefer sustainable products."],
      ["Consumerism", "noun", "Iste'molchilik madaniyati", "Потребительство", "A social focus on buying and owning goods.", "Consumerism can encourage unnecessary spending."],
      ["Consumption", "noun", "Iste'mol", "Потребление", "The use of goods and services.", "Energy consumption has increased worldwide."],
      ["Consumer behaviour", "noun", "Iste'molchi xulq-atvori", "Потребительское поведение", "The way people choose and purchase products.", "Advertising can influence consumer behaviour."],
      ["Purchasing power", "noun", "Xarid qobiliyati", "Покупательная способность", "The amount of goods people can buy with their money.", "Inflation can weaken purchasing power."],
      ["Affordability", "noun", "Moliyaviy jihatdan hamyonboplik", "Доступность по цене", "The quality of being reasonably priced.", "Housing affordability is a serious issue."],
      ["Affordable", "adjective", "Hamyonbop", "Доступный по цене", "Not too expensive for people to buy.", "Affordable housing is essential for families."],
      ["Expenditure pattern", "noun", "Xarajatlar tarkibi", "Структура расходов", "The way money is spent over time.", "Household expenditure patterns vary between regions."],
      ["Budget", "noun/verb", "Byudjet; xarajatlarni rejalashtirmoq", "Бюджет; планировать расходы", "A financial plan for income and spending.", "Students should learn how to manage a budget."],
      ["Budgeting", "noun", "Byudjetni rejalashtirish", "Планирование бюджета", "The process of planning how money will be spent.", "Budgeting helps households control expenses."],
      ["Savings", "noun", "Jamg‘arma", "Сбережения", "Money kept for future use.", "Regular savings can provide financial security."],
      ["Debt", "noun", "Qarz", "Долг", "Money that is owed to another person or organisation.", "Excessive debt can create financial difficulties."],
      ["Loan", "noun", "Kredit; qarz", "Кредит; заём", "Money borrowed that must usually be repaid.", "The business applied for a bank loan."],
      ["Interest rate", "noun", "Foiz stavkasi", "Процентная ставка", "The percentage charged or earned on borrowed money.", "Interest rates influence borrowing decisions."],
      ["Taxation", "noun", "Soliqqa tortish", "Налогообложение", "The system of collecting taxes.", "Taxation provides funding for public services."],
      ["Taxpayer", "noun", "Soliq to‘lovchi", "Налогоплательщик", "A person or organisation that pays taxes.", "Taxpayers expect public money to be used responsibly."],
      ["Subsidy", "noun", "Subsidiya", "Субсидия", "Financial support provided to reduce costs.", "The government introduced a subsidy for farmers."],
      ["Trade", "noun/verb", "Savdo; savdo qilmoq", "Торговля; торговать", "The buying and selling of goods and services.", "International trade connects national economies."],
      ["Export", "noun/verb", "Eksport; eksport qilmoq", "Экспорт; экспортировать", "To sell goods or services to another country.", "The country exports agricultural products."],
      ["Import", "noun/verb", "Import; import qilmoq", "Импорт; импортировать", "To buy goods or services from another country.", "The company imports electronic equipment."],
      ["Trade deficit", "noun", "Savdo taqchilligi", "Торговый дефицит", "A situation where imports exceed exports.", "A trade deficit may affect the national economy."],
      ["Competition", "noun", "Raqobat", "Конкуренция", "The activity of businesses trying to attract customers.", "Competition can encourage better products."],
      ["Competitive", "adjective", "Raqobatbardosh", "Конкурентоспособный", "Able to compete successfully with others.", "The company offers competitive prices."],
      ["Monopoly", "noun", "Monopoliya", "Монополия", "A market controlled by a single supplier.", "A monopoly may limit consumer choice."]
    ]
  }
];

preAdvancedSetsPart9.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 450 words loaded.");
const preAdvancedSetsPart10 = [
  {
    name: "Academic Verbs and Descriptive Language",
    words: [
      ["Analyse", "verb", "Tahlil qilmoq", "Анализировать", "To examine something carefully.", "Researchers analyse data before reaching conclusions."],
      ["Assess", "verb", "Baholamoq", "Оценивать", "To judge the quality or importance of something.", "The report assesses the impact of technology."],
      ["Evaluate", "verb", "Baholamoq; tahliliy xulosa qilmoq", "Оценивать", "To determine the value or effectiveness of something.", "The study evaluates different teaching methods."],
      ["Examine", "verb", "Tekshirmoq; ko‘rib chiqmoq", "Изучать; исследовать", "To inspect or study something closely.", "The article examines social inequality."],
      ["Investigate", "verb", "Tergov qilmoq; tadqiq qilmoq", "Исследовать", "To study a subject to discover facts.", "Scientists investigate the causes of pollution."],
      ["Demonstrate", "verb", "Ko‘rsatib bermoq; isbotlamoq", "Демонстрировать", "To show clearly that something exists or is true.", "The results demonstrate the importance of education."],
      ["Illustrate", "verb", "Misol bilan tushuntirmoq", "Иллюстрировать", "To explain something using examples or pictures.", "The graph illustrates changes in population."],
      ["Indicate", "verb", "Ko‘rsatmoq; bildirmoq", "Указывать", "To show that something is likely or true.", "The findings indicate a positive trend."],
      ["Establish", "verb", "Aniqlamoq; tashkil etmoq", "Устанавливать", "To prove something or create something firmly.", "The research establishes a connection between the variables."],
      ["Identify", "verb", "Aniqlamoq; tanib olmoq", "Выявлять; определять", "To recognise or discover something.", "The study identifies several major problems."],
      ["Determine", "verb", "Belgilamoq; aniqlamoq", "Определять", "To discover something or make a decision.", "Several factors determine academic performance."],
      ["Suggest", "verb", "Taklif qilmoq; ko‘rsatmoq", "Предполагать; предлагать", "To present an idea or possibility.", "The evidence suggests that the policy was effective."],
      ["Imply", "verb", "Bilvosita anglatmoq", "Подразумевать", "To communicate an idea without stating it directly.", "The statement implies that further action is necessary."],
      ["Emphasise", "verb", "Ta'kidlamoq", "Подчёркивать", "To give special importance to something.", "The author emphasises the value of cooperation."],
      ["Highlight", "verb", "Ajratib ko‘rsatmoq", "Выделять; подчёркивать", "To draw attention to something important.", "The report highlights regional differences."],
      ["Clarify", "verb", "Aniqlashtirmoq; tushuntirmoq", "Разъяснять", "To make an idea easier to understand.", "The teacher clarified the main argument."],
      ["Interpret", "verb", "Talqin qilmoq", "Интерпретировать", "To explain the meaning of information.", "Different readers may interpret the results differently."],
      ["Illustrative", "adjective", "Misol tariqasidagi", "Иллюстративный", "Helping to explain or demonstrate something.", "The author provided illustrative examples."],
      ["Relevant", "adjective", "Aloqador; tegishli", "Актуальный; относящийся к делу", "Closely connected with the subject being discussed.", "Students should include relevant evidence."],
      ["Irrelevant", "adjective", "Aloqasiz; tegishli bo‘lmagan", "Не относящийся к делу", "Not connected with the subject.", "Irrelevant information weakens an argument."],
      ["Significant", "adjective", "Muhim; sezilarli", "Значительный", "Important or large enough to be noticed.", "There was a significant increase in employment."],
      ["Significance", "noun", "Ahamiyat; muhimlik", "Значимость", "The importance or meaning of something.", "The study explains the significance of the findings."],
      ["Considerable", "adjective", "Sezilarli; anchagina", "Значительный", "Large in amount or degree.", "The project requires considerable investment."],
      ["Substantial", "adjective", "Salmoqli; katta", "Существенный", "Large in amount, value or importance.", "The policy produced substantial improvements."],
      ["Marginal", "adjective", "Juda kichik; ozgina", "Незначительный; предельный", "Very small or limited in importance.", "The new system resulted in marginal improvements."],
      ["Gradual", "adjective", "Asta-sekin", "Постепенный", "Happening slowly over time.", "The country experienced gradual economic growth."],
      ["Gradually", "adverb", "Asta-sekinlik bilan", "Постепенно", "In a slow and continuous way.", "Public attitudes gradually changed."],
      ["Rapid", "adjective", "Tez; jadal", "Быстрый", "Happening very quickly.", "Rapid technological development has changed communication."],
      ["Rapidly", "adverb", "Tez sur'atda", "Быстро", "At a fast speed.", "The population is growing rapidly."],
      ["Steady", "adjective", "Barqaror; bir maromdagi", "Стабильный; устойчивый", "Regular and continuous without major changes.", "The company recorded steady progress."],
      ["Steadily", "adverb", "Barqaror ravishda", "Стабильно", "In a regular and continuous manner.", "Living standards have improved steadily."],
      ["Fluctuate", "verb", "O‘zgarib turmoq", "Колебаться", "To rise and fall irregularly.", "Food prices often fluctuate."],
      ["Fluctuation", "noun", "O‘zgarish; tebranish", "Колебание", "An irregular rise and fall.", "The graph shows fluctuations in demand."],
      ["Consistent", "adjective", "Izchil; barqaror", "Последовательный; стабильный", "Remaining the same or following a clear pattern.", "The results were consistent with earlier research."],
      ["Consistency", "noun", "Izchillik; barqarorlik", "Последовательность; стабильность", "The quality of remaining consistent.", "Consistency is important in academic writing."],
      ["Predominant", "adjective", "Ustun; asosiy", "Преобладающий", "More common or important than others.", "Agriculture remains a predominant economic activity."],
      ["Predominantly", "adverb", "Asosan; ko‘proq", "Преимущественно", "Mainly or mostly.", "The region is predominantly agricultural."],
      ["Widespread", "adjective", "Keng tarqalgan", "Широко распространённый", "Existing or happening across a large area.", "Internet access is now widespread."],
      ["Prevalent", "adjective", "Keng tarqalgan; ko‘p uchraydigan", "Распространённый", "Common or frequently found.", "This problem is prevalent in large cities."],
      ["Prevalence", "noun", "Tarqalish darajasi", "Распространённость", "The fact or degree of being common.", "The study measured the prevalence of the disease."],
      ["Approximately", "adverb", "Taxminan", "Приблизительно", "Almost but not exactly.", "Approximately half of the participants agreed."],
      ["Proportion", "noun", "Ulush; nisbat", "Доля; пропорция", "A part of a whole expressed in relation to the whole.", "A large proportion of students use digital resources."],
      ["Percentage", "noun", "Foiz", "Процент", "A proportion expressed as a number out of one hundred.", "The percentage of online shoppers increased."],
      ["Majority", "noun", "Ko‘pchilik", "Большинство", "More than half of a group.", "The majority of respondents supported the proposal."],
      ["Minority", "noun", "Ozchilik", "Меньшинство", "A smaller part of a group.", "A minority of participants disagreed."],
      ["Whereas", "conjunction", "Holbuki; aksincha", "Тогда как", "Used to contrast two different facts.", "Urban populations increased, whereas rural populations declined."],
      ["Nevertheless", "adverb", "Shunga qaramay", "Тем не менее", "Despite what has just been mentioned.", "The task was difficult; nevertheless, she completed it."],
      ["Furthermore", "adverb", "Bundan tashqari", "Кроме того", "In addition to what has already been stated.", "Furthermore, the policy could reduce costs."],
      ["Consequently", "adverb", "Natijada; oqibatda", "Следовательно", "As a result of something.", "Demand increased; consequently, prices rose."],
      ["Ultimately", "adverb", "Oxir-oqibat", "В конечном итоге", "Finally or after considering everything.", "Ultimately, education benefits society."]
    ]
  }
];

preAdvancedSetsPart10.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Pre-Advanced", set.name, set.words)
  );
});

console.log("EIZ Pre-Advanced vocabulary: 500 words loaded.");
const advancedSetsPart1 = [
  {
    name: "Society, Human Behaviour and Philosophy",
    words: [
      ["Paradigm", "noun", "Fikrlash modeli; paradigma", "Парадигма", "A typical pattern or model of thinking.", "Technology has created a new paradigm in education."],
      ["Paradigm shift", "noun", "Fikrlashdagi tub o‘zgarish", "Смена парадигмы", "A fundamental change in the way something is understood.", "The internet caused a paradigm shift in communication."],
      ["Ideology", "noun", "Mafkura", "Идеология", "A system of beliefs and ideas.", "Political ideology can influence public policy."],
      ["Ideological", "adjective", "Mafkuraviy", "Идеологический", "Relating to a particular system of beliefs.", "The debate revealed ideological differences."],
      ["Philosophical", "adjective", "Falsafiy", "Философский", "Relating to fundamental questions about life and knowledge.", "The discussion raised philosophical questions."],
      ["Ethical", "adjective", "Axloqiy; etik", "Этический", "Relating to principles of right and wrong.", "Companies face ethical challenges when using personal data."],
      ["Ethics", "noun", "Axloq; etika", "Этика", "Moral principles that guide behaviour.", "Professional ethics are essential in medicine."],
      ["Morality", "noun", "Axloqiylik", "Мораль; нравственность", "Principles concerning right and wrong behaviour.", "Society's views on morality can change over time."],
      ["Integrity", "noun", "Halollik; vijdonlilik", "Честность; порядочность", "The quality of being honest and having strong moral principles.", "Leaders should demonstrate integrity."],
      ["Autonomy", "noun", "Mustaqillik; o‘zini o‘zi boshqarish", "Автономия", "The ability to make independent decisions.", "Education can strengthen individual autonomy."],
      ["Autonomous", "adjective", "Mustaqil; avtonom", "Автономный", "Able to act independently.", "Autonomous decision-making is important in professional life."],
      ["Accountability", "noun", "Javobgarlik; hisobdorlik", "Подотчётность; ответственность", "The responsibility to explain and accept the results of one's actions.", "Government accountability strengthens public trust."],
      ["Responsibility", "noun", "Mas'uliyat", "Ответственность", "The duty to deal with something or accept its consequences.", "Social responsibility should be encouraged among businesses."],
      ["Conscience", "noun", "Vijdon", "Совесть", "The inner sense of what is right and wrong.", "A person's conscience can influence difficult decisions."],
      ["Empathy", "noun", "Hamdardlik; boshqaning holatini tushunish", "Эмпатия", "The ability to understand another person's feelings.", "Empathy improves relationships between individuals."],
      ["Compassion", "noun", "Rahm-shafqat", "Сострадание", "Sympathy and concern for people who are suffering.", "Compassion should be reflected in public services."],
      ["Altruism", "noun", "Beg‘araz yordam; fidoyilik", "Альтруизм", "Concern for the well-being of others without expecting rewards.", "Altruism can encourage community participation."],
      ["Altruistic", "adjective", "Beg‘araz; fidokorona", "Альтруистический", "Showing concern for others rather than oneself.", "Her altruistic actions benefited the entire community."],
      ["Resilience", "noun", "Qiyinchiliklardan tiklana olish qobiliyati", "Устойчивость; жизнестойкость", "The ability to recover from difficulties.", "Resilience helps communities overcome economic challenges."],
      ["Resilient", "adjective", "Bardoshli; chidamli", "Устойчивый; стойкий", "Able to recover quickly from difficulties.", "Resilient individuals adapt to unexpected changes."],
      ["Adversity", "noun", "Qiyinchilik; musibat", "Невзгоды; трудности", "A difficult or unpleasant situation.", "Education can help people overcome adversity."],
      ["Ambiguity", "noun", "Noaniqlik; ikki xil ma'no", "Неоднозначность", "The quality of having more than one possible meaning.", "The ambiguity of the statement caused confusion."],
      ["Ambiguous", "adjective", "Noaniq; ikki ma'noli", "Неоднозначный", "Having more than one possible interpretation.", "The instructions were deliberately ambiguous."],
      ["Perception", "noun", "Idrok; qarash", "Восприятие", "The way something is understood or interpreted.", "Media coverage can influence public perception."],
      ["Perceptive", "adjective", "Ziyrak; fahmli", "Проницательный", "Quick to understand and notice things.", "A perceptive observer can recognise subtle social changes."],
      ["Conformity", "noun", "Moslashish; umumiy qoidalarga bo‘ysunish", "Конформизм", "Behaviour that follows accepted rules or social expectations.", "Excessive conformity may discourage independent thinking."],
      ["Conform", "verb", "Moslashmoq; qoidalarga amal qilmoq", "Соответствовать; подчиняться", "To behave according to established standards.", "Individuals should not always conform to social pressure."],
      ["Nonconformity", "noun", "Umumiy qoidalarga mos kelmaslik", "Несоответствие; нонконформизм", "Failure or refusal to follow established customs.", "Nonconformity can encourage creative thinking."],
      ["Individualism", "noun", "Individualizm; shaxsiy mustaqillik", "Индивидуализм", "The belief that individual freedom and independence are important.", "Individualism is highly valued in some societies."],
      ["Collectivism", "noun", "Jamoaviylik; kollektivizm", "Коллективизм", "The belief that group interests are more important than individual interests.", "Collectivism emphasises shared social responsibilities."],
      ["Subjectivity", "noun", "Subyektivlik", "Субъективность", "The influence of personal feelings and opinions.", "Subjectivity can affect the interpretation of historical events."],
      ["Subjective", "adjective", "Subyektiv", "Субъективный", "Based on personal opinions rather than facts.", "Beauty is often considered a subjective concept."],
      ["Objectivity", "noun", "Xolislik; obyektivlik", "Объективность", "The quality of being based on facts rather than personal feelings.", "Objectivity is important in academic research."],
      ["Rationality", "noun", "Aqlga muvofiqlik; oqilonalik", "Рациональность", "The quality of making decisions based on reason.", "Rationality plays a role in economic decision-making."],
      ["Rational", "adjective", "Oqilona; mantiqiy", "Рациональный", "Based on reason and logical thinking.", "Governments should make rational policy decisions."],
      ["Irrational", "adjective", "Mantiqsiz; aqlga zid", "Иррациональный", "Not based on reason or logical thinking.", "Irrational fears can influence people's behaviour."],
      ["Scepticism", "noun", "Shubha bilan qarash", "Скептицизм", "An attitude of questioning whether something is true.", "Healthy scepticism encourages critical thinking."],
      ["Sceptical", "adjective", "Shubha bilan qaraydigan", "Скептический", "Not easily convinced that something is true.", "Researchers remain sceptical about unsupported claims."],
      ["Prejudice", "noun", "Xurofot; oldindan salbiy fikr", "Предубеждение", "An unfair opinion formed without sufficient knowledge.", "Education can help reduce prejudice."],
      ["Prejudiced", "adjective", "Bir tomonlama fikrga ega", "Предубеждённый", "Having an unfair opinion about someone or something.", "Prejudiced attitudes can damage social relationships."],
      ["Discrimination", "noun", "Kamsitish; diskriminatsiya", "Дискриминация", "Unfair treatment based on personal characteristics.", "Laws should protect individuals from discrimination."],
      ["Marginalisation", "noun", "Jamiyat chetiga surib qo‘yish", "Маргинализация", "The process of treating a group as less important or excluding it.", "Marginalisation can limit access to education."],
      ["Marginalise", "verb", "Jamiyat chetiga surmoq", "Маргинализировать", "To treat a person or group as unimportant.", "Certain policies may marginalise vulnerable communities."],
      ["Alienation", "noun", "Begonalashuv; uzoqlashish", "Отчуждение", "A feeling of isolation or separation from society.", "Rapid urban development may contribute to social alienation."],
      ["Alienated", "adjective", "Begonalashgan; uzoqlashgan", "Отчуждённый", "Feeling isolated or disconnected from others.", "Some young people feel alienated from political institutions."],
      ["Solidarity", "noun", "Birdamlik; hamjihatlik", "Солидарность", "Unity and mutual support within a group.", "Community solidarity is vital during difficult periods."],
      ["Cohesion", "noun", "Jipslik; hamjihatlik", "Сплочённость", "The state of being united and connected.", "Social cohesion contributes to national stability."],
      ["Coexistence", "noun", "Birgalikda mavjud bo‘lish", "Сосуществование", "The condition of different groups living together peacefully.", "Peaceful coexistence requires mutual respect."],
      ["Tolerance", "noun", "Bag‘rikenglik; toqat", "Толерантность", "Respect for opinions and practices different from one's own.", "Tolerance is essential in multicultural societies."],
      ["Intolerance", "noun", "Bag‘rikenglikning yo‘qligi", "Нетолерантность", "Unwillingness to accept different beliefs or behaviour.", "Intolerance can lead to social conflict."]
    ]
  }
];

advancedSetsPart1.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 50 words loaded.");
const advancedSetsPart2 = [
  {
    name: "Politics, Power and International Relations",
    words: [
      ["Sovereignty", "noun", "Suverenitet; mustaqillik", "Суверенитет", "The authority of a state to govern itself independently.", "National sovereignty is a central principle of international law."],
      ["Sovereign", "adjective/noun", "Suveren; mustaqil davlat", "Суверенный; государь", "Having supreme authority over a territory.", "Every sovereign state has the right to make its own laws."],
      ["Diplomacy", "noun", "Diplomatiya", "Дипломатия", "The management of relations between countries through negotiation.", "Diplomacy can prevent international disputes from escalating."],
      ["Diplomatic", "adjective", "Diplomatik", "Дипломатический", "Relating to relations between countries or tactful communication.", "A diplomatic approach helped resolve the disagreement."],
      ["Diplomat", "noun", "Diplomat", "Дипломат", "An official who represents a country abroad.", "The diplomat attended the international summit."],
      ["Bilateral", "adjective", "Ikki tomonlama", "Двусторонний", "Involving two countries or parties.", "The countries signed a bilateral trade agreement."],
      ["Multilateral", "adjective", "Ko‘p tomonlama", "Многосторонний", "Involving several countries or parties.", "Multilateral cooperation is necessary to address global challenges."],
      ["Unilateral", "adjective", "Bir tomonlama", "Односторонний", "Taken by one country or party without agreement from others.", "The unilateral decision attracted international criticism."],
      ["Geopolitics", "noun", "Geosiyosat", "Геополитика", "The influence of geography on international politics.", "Energy resources often shape geopolitics."],
      ["Geopolitical", "adjective", "Geosiyosiy", "Геополитический", "Relating to the political importance of geographical factors.", "The region has considerable geopolitical significance."],
      ["Hegemony", "noun", "Ustunlik; gegemonlik", "Гегемония", "Dominance or leadership exercised by one state or group.", "The country sought to maintain its regional hegemony."],
      ["Hegemonic", "adjective", "Gegemonlikka oid", "Гегемонистский", "Relating to dominance or control over others.", "Hegemonic powers can influence international institutions."],
      ["Autocracy", "noun", "Avtokratiya; yakka hokimlik", "Автократия", "A system of government controlled by one ruler.", "Autocracy concentrates political power in a single authority."],
      ["Autocratic", "adjective", "Avtokratik; yakka hokimlikka asoslangan", "Автократический", "Exercising power without meaningful public participation.", "Autocratic governments often restrict political opposition."],
      ["Authoritarianism", "noun", "Avtoritarizm", "Авторитаризм", "A system that prioritises strong central authority and limits political freedoms.", "Authoritarianism can weaken democratic institutions."],
      ["Authoritarian", "adjective", "Avtoritar", "Авторитарный", "Expecting strict obedience to authority.", "Authoritarian leadership can limit public debate."],
      ["Totalitarianism", "noun", "Totalitarizm", "Тоталитаризм", "A system in which the state seeks extensive control over society.", "Totalitarianism severely restricts individual freedoms."],
      ["Democratic", "adjective", "Demokratik", "Демократический", "Based on public participation and political equality.", "Democratic institutions require public accountability."],
      ["Legitimacy", "noun", "Qonuniylik; qonuniy hokimiyat", "Легитимность", "The acceptance of authority as rightful or justified.", "Public trust is important for political legitimacy."],
      ["Legitimate", "adjective", "Qonuniy; asosli", "Законный; легитимный", "Lawful or justified according to accepted principles.", "Citizens have legitimate concerns about public services."],
      ["Governance", "noun", "Boshqaruv tizimi", "Управление; государственное управление", "The process of directing and managing an organisation or country.", "Effective governance promotes economic stability."],
      ["Governance framework", "noun", "Boshqaruv tizimi asoslari", "Система управления", "A structure of rules and processes guiding decision-making.", "A transparent governance framework improves accountability."],
      ["Bureaucracy", "noun", "Byurokratiya", "Бюрократия", "A system of administration involving formal procedures and officials.", "Excessive bureaucracy can delay public projects."],
      ["Bureaucratic", "adjective", "Byurokratik", "Бюрократический", "Relating to complicated administrative procedures.", "Bureaucratic obstacles discourage small businesses."],
      ["Diplomatic immunity", "noun", "Diplomatik daxlsizlik", "Дипломатический иммунитет", "Legal protection granted to certain diplomatic representatives.", "Diplomatic immunity is governed by international agreements."],
      ["Treaty", "noun", "Xalqaro shartnoma", "Договор", "A formal agreement between countries.", "The treaty established a framework for cooperation."],
      ["Convention", "noun", "Konvensiya; xalqaro bitim", "Конвенция", "A formal international agreement or established practice.", "The convention sets standards for protecting human rights."],
      ["Ratify", "verb", "Rasmiy tasdiqlamoq", "Ратифицировать", "To formally approve an agreement or treaty.", "The parliament voted to ratify the agreement."],
      ["Ratification", "noun", "Rasmiy tasdiqlash", "Ратификация", "The formal approval of an agreement.", "The treaty requires parliamentary ratification."],
      ["Sanction", "noun/verb", "Sanksiya; cheklov", "Санкция", "An official measure imposed to influence a country's behaviour.", "Economic sanctions can affect international trade."],
      ["Embargo", "noun", "Savdo taqiqi; embargo", "Эмбарго", "An official restriction on trade with a country.", "The embargo disrupted several supply chains."],
      ["Mediation", "noun", "Vositachilik", "Посредничество", "The process of helping opposing parties reach an agreement.", "International mediation may help settle disputes."],
      ["Mediator", "noun", "Vositachi", "Посредник", "A person who helps opposing parties negotiate.", "The mediator proposed a neutral negotiation process."],
      ["Arbitration", "noun", "Hakamlik orqali nizoni hal qilish", "Арбитраж", "A process in which an independent person settles a dispute.", "The companies agreed to resolve the dispute through arbitration."],
      ["Negotiation", "noun", "Muzokara", "Переговоры", "A discussion intended to reach an agreement.", "Successful negotiation requires patience and compromise."],
      ["Negotiator", "noun", "Muzokarachi", "Переговорщик", "A person who conducts formal discussions to reach an agreement.", "The negotiator presented a revised proposal."],
      ["Compromise", "noun/verb", "Murosa; kelishuv", "Компромисс", "An agreement in which each side accepts some conditions.", "Both parties reached a compromise."],
      ["Concession", "noun", "Yon berish; murosa", "Уступка", "Something accepted or given up during negotiations.", "The agreement required concessions from both sides."],
      ["Reconciliation", "noun", "Yarashuv; munosabatlarni tiklash", "Примирение", "The restoration of friendly relations after disagreement.", "National reconciliation can support long-term peace."],
      ["Bipartisan", "adjective", "Ikki siyosiy partiya qo‘llab-quvvatlagan", "Двухпартийный", "Supported by two major political parties.", "The proposal received bipartisan support."],
      ["Coalition", "noun", "Koalitsiya; ittifoq", "Коалиция", "An alliance formed by different groups or parties.", "Several parties formed a coalition government."],
      ["Coalition government", "noun", "Koalitsion hukumat", "Коалиционное правительство", "A government formed by multiple political parties.", "The coalition government introduced several reforms."],
      ["Constituency", "noun", "Saylov okrugi; saylovchilar guruhi", "Избирательный округ", "A group of voters represented by an elected official.", "The representative met members of the constituency."],
      ["Referendum", "noun", "Referendum", "Референдум", "A public vote on a particular political question.", "The constitutional amendment was put to a referendum."],
      ["Franchise", "noun", "Saylov huquqi", "Избирательное право", "The right to vote in public elections.", "Expanding the franchise increased political participation."],
      ["Incumbent", "noun/adjective", "Amaldagi rahbar; amaldagi lavozim egasi", "Действующий руководитель", "A person currently holding an official position.", "The incumbent president announced new reforms."],
      ["Opposition", "noun", "Muxolifat", "Оппозиция", "Political parties or groups that challenge the government.", "The opposition demanded greater transparency."],
      ["Dissent", "noun/verb", "Norozilik; qarshi fikr bildirmoq", "Несогласие; выражать несогласие", "The expression of disagreement with an official view.", "Political dissent is an important part of public debate."],
      ["Dissenting", "adjective", "Qarshi fikrdagi", "Несогласный", "Expressing disagreement with an established opinion.", "The judge issued a dissenting opinion."],
      ["Political pluralism", "noun", "Siyosiy plyuralizm", "Политический плюрализм", "The coexistence of different political opinions and groups.", "Political pluralism encourages a diversity of perspectives."]
    ]
  }
];

advancedSetsPart2.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 100 words loaded.");
const advancedSetsPart3 = [
  {
    name: "Business, Leadership and Strategic Thinking",
    words: [
      ["Acumen", "noun", "Zehn; ishbilarmonlik qobiliyati", "Проницательность", "The ability to make good judgements in a particular field.", "Business acumen is essential for successful entrepreneurs."],
      ["Acumen-driven", "adjective", "Zehn va tajribaga asoslangan", "Основанный на деловой проницательности", "Guided by practical understanding and sound judgement.", "Acumen-driven decisions can improve organisational performance."],
      ["Strategic", "adjective", "Strategik", "Стратегический", "Relating to long-term aims and plans.", "Strategic planning helps organisations remain competitive."],
      ["Strategy", "noun", "Strategiya", "Стратегия", "A plan designed to achieve a particular objective.", "The company developed a strategy for international expansion."],
      ["Strategise", "verb", "Strategiya ishlab chiqmoq", "Разрабатывать стратегию", "To plan actions carefully to achieve a goal.", "Businesses must strategise before entering new markets."],
      ["Visionary", "adjective/noun", "Uzoqni ko‘ra oladigan; ilg‘or fikrli", "Дальновидный; визионер", "Able to imagine and plan for future developments.", "Visionary leaders often introduce transformative ideas."],
      ["Foresight", "noun", "Oldindan ko‘ra bilish", "Предусмотрительность", "The ability to anticipate future events or needs.", "Effective leadership requires considerable foresight."],
      ["Pragmatic", "adjective", "Amaliy; pragmatik", "Прагматичный", "Focused on practical solutions rather than theory.", "The organisation adopted a pragmatic approach."],
      ["Pragmatism", "noun", "Amaliy yondashuv; pragmatizm", "Прагматизм", "A practical approach to solving problems.", "Pragmatism can help managers handle uncertainty."],
      ["Innovation", "noun", "Innovatsiya; yangilik", "Инновация", "The introduction of new ideas or methods.", "Innovation is central to long-term business growth."],
      ["Innovative", "adjective", "Innovatsion; yangicha", "Инновационный", "Introducing original ideas or methods.", "The company developed an innovative business model."],
      ["Disruptive", "adjective", "Mavjud tizimni tubdan o‘zgartiruvchi", "Подрывной; революционный", "Causing major changes to an established industry or system.", "Disruptive technology can transform entire industries."],
      ["Disruption", "noun", "Keskin o‘zgarish; izdan chiqish", "Нарушение; преобразование", "A significant interruption or change to an existing system.", "Digital disruption has reshaped traditional retail."],
      ["Entrepreneurial", "adjective", "Tadbirkorlikka oid", "Предпринимательский", "Showing initiative and willingness to develop business opportunities.", "Entrepreneurial thinking encourages creative problem-solving."],
      ["Initiative", "noun", "Tashabbus", "Инициатива", "The ability to act independently and begin something.", "Employees are encouraged to demonstrate initiative."],
      ["Proactive", "adjective", "Oldindan chora ko‘ruvchi", "Проактивный", "Taking action before problems occur.", "Proactive management can prevent serious difficulties."],
      ["Proactivity", "noun", "Oldindan harakat qilish qobiliyati", "Проактивность", "The practice of anticipating and addressing future needs.", "Proactivity is valued in effective leadership."],
      ["Delegation", "noun", "Vazifalarni topshirish", "Делегирование", "The process of assigning responsibilities to others.", "Effective delegation improves team efficiency."],
      ["Delegate", "verb/noun", "Vazifa topshirmoq; vakil", "Делегировать; представитель", "To give responsibility or authority to another person.", "Managers should delegate tasks appropriately."],
      ["Accountable", "adjective", "Hisobdor; javobgar", "Подотчётный; ответственный", "Responsible for actions and expected to explain them.", "Managers should remain accountable for their decisions."],
      ["Transparent", "adjective", "Ochiq; shaffof", "Прозрачный", "Operating openly without hiding important information.", "Transparent communication builds employee trust."],
      ["Transparency", "noun", "Ochiqlik; shaffoflik", "Прозрачность", "The quality of being open and clear.", "Financial transparency strengthens investor confidence."],
      ["Stakeholder", "noun", "Manfaatdor tomon", "Заинтересованная сторона", "A person or group affected by an organisation's activities.", "Stakeholders should participate in major decisions."],
      ["Shareholder", "noun", "Aksiyador", "Акционер", "A person who owns shares in a company.", "Shareholders expect responsible financial management."],
      ["Merger", "noun", "Kompaniyalarning birlashuvi", "Слияние", "The combination of two organisations into one.", "The merger created a larger international business."],
      ["Acquisition", "noun", "Sotib olish; kompaniyani qo‘lga kiritish", "Приобретение; поглощение", "The process of purchasing another company.", "The acquisition expanded the firm's international presence."],
      ["Conglomerate", "noun", "Turli sohalardagi kompaniyalar guruhi", "Конгломерат", "A large company consisting of several different businesses.", "The conglomerate operates across multiple industries."],
      ["Diversification", "noun", "Faoliyatni turli yo‘nalishlarga kengaytirish", "Диверсификация", "The process of developing a wider range of products or activities.", "Diversification can reduce business risk."],
      ["Diversify", "verb", "Turli yo‘nalishlarga kengaytirmoq", "Диверсифицировать", "To develop a wider range of activities or products.", "The company plans to diversify its services."],
      ["Scalability", "noun", "Kengayish imkoniyati", "Масштабируемость", "The ability to grow without losing efficiency.", "Scalability is important for technology businesses."],
      ["Scalable", "adjective", "Kengaytirish mumkin bo‘lgan", "Масштабируемый", "Able to grow while maintaining performance.", "The platform offers a scalable business solution."],
      ["Sustainability", "noun", "Barqarorlik", "Устойчивость", "The ability to continue over time without exhausting resources.", "Environmental sustainability is a business priority."],
      ["Viability", "noun", "Hayotiylik; amalga oshirish imkoniyati", "Жизнеспособность", "The ability to work successfully or continue existing.", "The company assessed the viability of the proposal."],
      ["Viable", "adjective", "Amalga oshirish mumkin bo‘lgan", "Жизнеспособный", "Capable of working successfully.", "The proposal offers a viable alternative."],
      ["Feasibility", "noun", "Amalga oshirish imkoniyati", "Осуществимость", "The possibility of successfully carrying out a plan.", "The team conducted a feasibility study."],
      ["Feasible", "adjective", "Amalga oshirish mumkin bo‘lgan", "Осуществимый", "Possible and practical to achieve.", "The deadline is ambitious but feasible."],
      ["Optimisation", "noun", "Optimallashtirish", "Оптимизация", "The process of making something as effective as possible.", "Process optimisation reduced operating costs."],
      ["Optimise", "verb", "Optimallashtirmoq", "Оптимизировать", "To make something as effective as possible.", "The company aims to optimise its resources."],
      ["Efficiency", "noun", "Samaradorlik", "Эффективность", "The ability to achieve results without wasting resources.", "Operational efficiency can improve profitability."],
      ["Inefficiency", "noun", "Samarasizlik", "Неэффективность", "The failure to achieve results without wasting resources.", "Administrative inefficiency can increase business costs."],
      ["Bottleneck", "noun", "Jarayonni sekinlashtiruvchi to‘siq", "Узкое место", "A point that restricts the progress of a process.", "Limited staffing became a bottleneck in production."],
      ["Overhead", "noun", "Umumiy operatsion xarajatlar", "Накладные расходы", "Regular costs of operating a business.", "The firm reduced its administrative overhead."],
      ["Profitability", "noun", "Daromadlilik", "Рентабельность", "The ability of a business to generate profit.", "The new strategy improved profitability."],
      ["Competitive advantage", "noun", "Raqobat ustunligi", "Конкурентное преимущество", "A quality that makes a business more successful than competitors.", "Customer service can provide a competitive advantage."],
      ["Market penetration", "noun", "Bozorga chuqur kirib borish", "Проникновение на рынок", "The extent to which a product gains customers in a market.", "The firm increased market penetration through lower prices."],
      ["Market saturation", "noun", "Bozorning to‘yinishi", "Насыщение рынка", "A situation where most potential customers already use a product.", "Market saturation can limit further growth."],
      ["Brand equity", "noun", "Brendning bozordagi qiymati", "Капитал бренда", "The value a brand gains from public recognition and trust.", "Strong brand equity can increase customer loyalty."],
      ["Brand loyalty", "noun", "Brendga sodiqlik", "Лояльность к бренду", "The tendency of customers to repeatedly choose a particular brand.", "Consistent quality helps develop brand loyalty."],
      ["Corporate governance", "noun", "Korporativ boshqaruv", "Корпоративное управление", "The system used to direct and control a company.", "Good corporate governance promotes accountability."],
      ["Succession planning", "noun", "Rahbarlar almashinuvini rejalashtirish", "Планирование преемственности", "Preparing people to take over important organisational roles.", "Succession planning protects long-term organisational stability."]
    ]
  }
];

advancedSetsPart3.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 150 words loaded.");
const advancedSetsPart4 = [
  {
    name: "Science, Research and Intellectual Development",
    words: [
      ["Empirical", "adjective", "Tajriba va kuzatuvga asoslangan", "Эмпирический", "Based on observation or experiments rather than theory alone.", "The researchers collected empirical evidence."],
      ["Empiricism", "noun", "Empirizm; tajribaga asoslangan bilim", "Эмпиризм", "The theory that knowledge comes primarily from experience.", "Empiricism emphasises observation and experimentation."],
      ["Hypothesis", "noun", "Ilmiy faraz", "Гипотеза", "A proposed explanation that can be tested.", "The scientists developed a hypothesis."],
      ["Hypothesise", "verb", "Faraz qilmoq", "Выдвигать гипотезу", "To suggest an explanation that can be tested.", "Researchers hypothesise that sleep affects memory."],
      ["Theoretical", "adjective", "Nazariy", "Теоретический", "Based on ideas rather than practical application.", "The research challenges existing theoretical assumptions."],
      ["Theorise", "verb", "Nazariya ishlab chiqmoq", "Теоретизировать", "To develop an explanation based on ideas and reasoning.", "Scientists theorise about the origins of the universe."],
      ["Methodology", "noun", "Tadqiqot metodologiyasi", "Методология", "The system of methods used in research.", "The study employed a rigorous methodology."],
      ["Methodological", "adjective", "Metodologik", "Методологический", "Relating to research methods and procedures.", "The researchers addressed methodological limitations."],
      ["Quantitative", "adjective", "Miqdoriy", "Количественный", "Involving numerical data and measurements.", "The study used quantitative research methods."],
      ["Qualitative", "adjective", "Sifatga oid", "Качественный", "Involving descriptions, experiences and non-numerical information.", "Qualitative interviews revealed personal experiences."],
      ["Variable", "noun/adjective", "O‘zgaruvchi; o‘zgaruvchan", "Переменная; изменчивый", "A factor that can change in an experiment or study.", "Age was an important variable in the research."],
      ["Correlation", "noun", "O‘zaro bog‘liqlik", "Корреляция", "A relationship between two or more factors.", "The study identified a correlation between exercise and well-being."],
      ["Correlate", "verb", "O‘zaro bog‘liq bo‘lmoq", "Коррелировать", "To have a relationship with another factor.", "Income levels may correlate with educational opportunities."],
      ["Causation", "noun", "Sababiy bog‘lanish", "Причинно-следственная связь", "The relationship in which one event causes another.", "Correlation does not necessarily establish causation."],
      ["Causal", "adjective", "Sababiy", "Причинный", "Relating to the cause of something.", "Researchers examined the causal relationship between the variables."],
      ["Inference", "noun", "Mantiqiy xulosa", "Умозаключение", "A conclusion reached using available evidence.", "The findings support a reasonable inference."],
      ["Infer", "verb", "Xulosa chiqarmoq", "Делать вывод", "To reach a conclusion from evidence or reasoning.", "Scientists infer patterns from experimental results."],
      ["Deduction", "noun", "Deduksiya; mantiqiy xulosa", "Дедукция", "A conclusion reached through logical reasoning.", "The argument relies on logical deduction."],
      ["Deductive", "adjective", "Deduktiv; mantiqiy xulosa chiqarishga oid", "Дедуктивный", "Based on reasoning from general principles to specific conclusions.", "Deductive reasoning is used in mathematical proofs."],
      ["Induction", "noun", "Induksiya; xususiy holatlardan umumiy xulosa", "Индукция", "Reasoning from specific observations to general conclusions.", "Induction helps researchers develop general explanations."],
      ["Inductive", "adjective", "Induktiv", "Индуктивный", "Based on specific observations used to form general conclusions.", "The researcher adopted an inductive approach."],
      ["Scrutiny", "noun", "Sinchkov tekshiruv", "Тщательное изучение", "Careful and detailed examination.", "The proposal underwent close academic scrutiny."],
      ["Scrutinise", "verb", "Sinchiklab tekshirmoq", "Тщательно изучать", "To examine something very carefully.", "Experts scrutinised the research findings."],
      ["Rigorous", "adjective", "Qat'iy; puxta; sinchkov", "Строгий; тщательный", "Extremely thorough, careful and accurate.", "The study followed a rigorous research process."],
      ["Rigour", "noun", "Puxtalik; qat'iylik", "Строгость; тщательность", "The quality of being thorough and precise.", "Academic rigour strengthens scientific credibility."],
      ["Replicate", "verb", "Takrorlamoq; qayta amalga oshirmoq", "Воспроизводить", "To repeat an experiment or study to check its findings.", "Other scientists attempted to replicate the experiment."],
      ["Replication", "noun", "Qayta takrorlash", "Воспроизведение", "The process of repeating research to verify results.", "Replication is essential for scientific reliability."],
      ["Replicable", "adjective", "Takrorlash mumkin bo‘lgan", "Воспроизводимый", "Able to be repeated with similar results.", "The experiment should produce replicable results."],
      ["Reproducibility", "noun", "Qayta hosil qilish imkoniyati", "Воспроизводимость", "The ability to obtain consistent results through repeated research.", "Reproducibility is a key scientific principle."],
      ["Validity", "noun", "Haqiqiylik; asoslanganlik", "Достоверность; валидность", "The extent to which something measures what it should.", "The researchers questioned the validity of the results."],
      ["Valid", "adjective", "Asosli; haqiqiy", "Обоснованный; действительный", "Based on sound reasoning or acceptable evidence.", "The conclusion is supported by valid evidence."],
      ["Reliability", "noun", "Ishonchlilik", "Надёжность", "The consistency of results or measurements.", "Reliability is important in experimental research."],
      ["Reliable", "adjective", "Ishonchli", "Надёжный", "Producing consistent and dependable results.", "The instrument provides reliable measurements."],
      ["Limitation", "noun", "Cheklov; kamchilik", "Ограничение", "A factor that restricts the scope or effectiveness of something.", "The researchers acknowledged several limitations."],
      ["Constraint", "noun", "Cheklov; to‘siq", "Ограничение; препятствие", "A restriction that limits available choices or actions.", "Limited funding was a major research constraint."],
      ["Constrain", "verb", "Cheklamoq", "Ограничивать", "To restrict someone's actions or possibilities.", "Financial difficulties can constrain scientific progress."],
      ["Anomaly", "noun", "Me'yordan chetga chiqish; noodatiy holat", "Аномалия", "Something that differs from what is normal or expected.", "The researchers investigated an unusual anomaly."],
      ["Anomalous", "adjective", "Noodatiy; me'yordan chetga chiqqan", "Аномальный", "Different from what is expected or usual.", "The experiment produced anomalous results."],
      ["Outlier", "noun", "Umumiy ko‘rsatkichlardan keskin farq qiluvchi qiymat", "Выброс; нетипичное значение", "A data point that differs greatly from others.", "One outlier affected the average score."],
      ["Discrepancy", "noun", "Nomuvofiqlik; tafovut", "Расхождение; несоответствие", "A difference between two things that should be similar.", "The report revealed a discrepancy in the data."],
      ["Discrepant", "adjective", "Bir-biriga mos kelmaydigan", "Расходящийся; несоответствующий", "Showing a difference or inconsistency.", "The researchers examined discrepant findings."],
      ["Extrapolate", "verb", "Mavjud ma'lumotdan kelib chiqib taxmin qilmoq", "Экстраполировать", "To estimate unknown information using known data.", "Scientists extrapolate future trends from current observations."],
      ["Extrapolation", "noun", "Mavjud ma'lumot asosida taxmin qilish", "Экстраполяция", "An estimate based on extending known information.", "The prediction involved some degree of extrapolation."],
      ["Provisional", "adjective", "Vaqtinchalik; dastlabki", "Предварительный; временный", "Arranged or accepted for the present but not final.", "The researchers published provisional findings."],
      ["Tentative", "adjective", "Taxminiy; qat'iy bo‘lmagan", "Предварительный; неуверенный", "Not yet certain or fully developed.", "The conclusions remain tentative."],
      ["Preliminary", "adjective", "Dastlabki", "Предварительный", "Occurring before a more complete investigation.", "Preliminary results suggest a possible connection."],
      ["Conclusive", "adjective", "Aniq va yakuniy xulosa beruvchi", "Окончательный; убедительный", "Providing a definite answer or result.", "The experiment did not produce conclusive evidence."],
      ["Inconclusive", "adjective", "Aniq xulosaga olib kelmaydigan", "Неубедительный; неопределённый", "Not leading to a definite conclusion.", "The findings were inconclusive due to limited data."],
      ["Peer review", "noun", "Ilmiy ekspertlar tekshiruvi", "Рецензирование", "Evaluation of academic work by other specialists.", "Peer review helps maintain research standards."],
      ["Peer-reviewed", "adjective", "Ilmiy ekspertlar tomonidan tekshirilgan", "Прошедший рецензирование", "Evaluated by experts before publication.", "The article appeared in a peer-reviewed journal."]
    ]
  }
];

advancedSetsPart4.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 200 words loaded.");
const advancedSetsPart5 = [
  {
    name: "Law, Justice and Human Rights",
    words: [
      ["jurisdiction", "noun", "sudlov vakolati", "юрисдикция", "The official authority of a court or institution to make legal decisions.", "The court has jurisdiction over the dispute."],
      ["legislation", "noun", "qonunchilik", "законодательство", "Laws considered collectively or the process of making laws.", "New legislation aims to protect consumers."],
      ["litigation", "noun", "sud jarayoni", "судебное разбирательство", "The process of taking legal action.", "The company faced lengthy litigation."],
      ["prosecution", "noun", "jinoiy ta'qib", "обвинение", "The process of bringing someone to court for a crime.", "The prosecution presented substantial evidence."],
      ["indictment", "noun", "rasmiy ayblov", "обвинительное заключение", "A formal accusation that someone has committed a crime.", "The indictment contained several serious charges."],
      ["acquittal", "noun", "oqlanish", "оправдание", "A legal decision that someone is not guilty.", "The defendant celebrated his acquittal."],
      ["jurisprudence", "noun", "huquqshunoslik nazariyasi", "юриспруденция", "The theory and philosophy of law.", "She studied jurisprudence at university."],
      ["precedent", "noun", "huquqiy namuna", "прецедент", "An earlier decision used as an example in later cases.", "The ruling established an important precedent."],
      ["statute", "noun", "qonun hujjati", "законодательный акт", "A written law formally passed by a legislative body.", "The statute regulates employment conditions."],
      ["amendment", "noun", "tuzatish; o'zgartirish", "поправка", "A formal change made to a law or document.", "The amendment strengthened privacy protections."],
      ["constitutional", "adjective", "konstitutsiyaviy", "конституционный", "Relating to a country's constitution.", "The proposal raised constitutional concerns."],
      ["sovereignty", "noun", "suverenitet", "суверенитет", "The authority of a state to govern itself independently.", "National sovereignty remains a central principle."],
      ["immunity", "noun", "huquqiy daxlsizlik", "иммунитет", "Protection from certain legal responsibilities or prosecution.", "Diplomatic immunity is recognised under international law."],
      ["extradition", "noun", "ekstraditsiya", "экстрадиция", "The official transfer of a person to another country for legal proceedings.", "The government considered the extradition request."],
      ["juror", "noun", "sud hay'ati a'zosi", "присяжный заседатель", "A member of a jury who decides a case.", "Each juror considered the available evidence."],
      ["testimony", "noun", "guvohlik", "свидетельские показания", "A formal statement given by a witness.", "Her testimony clarified several important details."],
      ["allegation", "noun", "da'vo; ayblov", "обвинение; утверждение", "A claim that someone has done something wrong, not yet proven.", "The allegation required further investigation."],
      ["defamation", "noun", "tuhmat; obro'sizlantirish", "клевета", "The act of damaging someone's reputation through false statements.", "The journalist faced a defamation lawsuit."],
      ["negligence", "noun", "e'tiborsizlik", "халатность", "Failure to take reasonable care.", "The accident was attributed to professional negligence."],
      ["liability", "noun", "huquqiy javobgarlik", "ответственность", "Legal responsibility for something.", "The contract clearly defines financial liability."],
      ["accountability", "noun", "hisobdorlik", "подотчётность", "The obligation to explain and accept responsibility for actions.", "Public accountability strengthens democratic institutions."],
      ["impartiality", "noun", "xolislik", "беспристрастность", "The quality of being fair and not favouring either side.", "Judicial impartiality is essential for public trust."],
      ["arbitrary", "adjective", "o'zboshimcha; asossiz", "произвольный", "Based on personal preference rather than reason or established rules.", "Arbitrary decisions can undermine public confidence."],
      ["discretion", "noun", "ixtiyoriy vakolat", "усмотрение", "The freedom to make decisions within certain limits.", "The judge exercised discretion carefully."],
      ["redress", "noun", "zararni qoplash; adolatni tiklash", "возмещение; восстановление справедливости", "A remedy or compensation for a wrong.", "Victims sought legal redress."],
      ["restitution", "noun", "zararni qaytarish", "возмещение ущерба", "The act of returning something or compensating for a loss.", "The court ordered restitution to the victims."],
      ["reconciliation", "noun", "yarashuv; murosaga kelish", "примирение", "The restoration of friendly relations after disagreement or conflict.", "The agreement promoted national reconciliation."],
      ["discrimination", "noun", "kamsitish", "дискриминация", "Unfair treatment based on personal characteristics.", "The law prohibits discrimination in employment."],
      ["persecution", "noun", "ta'qib qilish", "преследование", "Cruel or unfair treatment because of beliefs or identity.", "The organisation documented cases of persecution."],
      ["marginalisation", "noun", "chetda qoldirish", "маргинализация", "The process of treating a group as unimportant or excluding it.", "Marginalisation can restrict access to education."],
      ["emancipation", "noun", "ozodlikka chiqarish", "освобождение", "The process of gaining freedom from legal or social restrictions.", "The movement demanded women's emancipation."],
      ["prohibition", "noun", "taqiq", "запрет", "An official rule that prevents something.", "The prohibition applies to certain harmful practices."],
      ["enforcement", "noun", "qonunni ijro etish", "обеспечение соблюдения закона", "The act of making sure that laws and rules are obeyed.", "Effective enforcement is necessary for legal reform."],
      ["compliance", "noun", "qoidalarga rioya qilish", "соблюдение", "The act of following laws, rules or requirements.", "The organisation improved its regulatory compliance."],
      ["sanction", "noun", "sanksiya; jazo chorasi", "санкция", "An official penalty imposed for breaking a rule or law.", "The country faced international sanctions."],
      ["deterrence", "noun", "oldini olish; tiyib turish", "сдерживание", "The use of measures intended to discourage harmful behaviour.", "The policy focuses on deterrence rather than punishment."],
      ["rehabilitation", "noun", "qayta moslashtirish", "реабилитация", "The process of helping someone return to a healthy or productive life.", "Rehabilitation can support successful reintegration."],
      ["incarceration", "noun", "qamoqqa olish", "заключение", "The act of putting someone in prison.", "The report examined the effects of incarceration."],
      ["detention", "noun", "hibsda saqlash", "задержание", "The act of keeping someone in official custody.", "The organisation questioned the legality of the detention."],
      ["asylum", "noun", "boshpana", "убежище", "Protection given by a country to someone escaping danger or persecution.", "The family applied for political asylum."],
      ["refugee", "noun", "qochoq", "беженец", "A person forced to leave their country because of danger or persecution.", "The programme provides assistance to refugees."],
      ["statelessness", "noun", "fuqaroliksizlik", "безгражданство", "The condition of not being recognised as a citizen by any country.", "Statelessness can prevent people from accessing basic rights."],
      ["humanitarian", "adjective", "insonparvarlikka oid", "гуманитарный", "Concerned with reducing suffering and protecting human welfare.", "Humanitarian organisations delivered emergency assistance."],
      ["atrocity", "noun", "o'ta shafqatsiz jinoyat", "зверство", "An extremely cruel or violent act.", "The investigation documented serious atrocities."],
      ["impunity", "noun", "jazosizlik", "безнаказанность", "Freedom from punishment for wrongdoing.", "The report criticised the culture of impunity."],
      ["accountable", "adjective", "javobgar; hisobdor", "подотчётный", "Required to explain or accept responsibility for actions.", "Officials must remain accountable to the public."],
      ["unconstitutional", "adjective", "konstitutsiyaga zid", "неконституционный", "Contrary to the principles or rules of a constitution.", "The court declared the measure unconstitutional."],
      ["enfranchisement", "noun", "saylov huquqini berish", "предоставление избирательных прав", "The granting of voting rights to a person or group.", "The reform expanded political enfranchisement."],
      ["injunction", "noun", "sud taqiqi", "судебный запрет", "A court order requiring someone to do or stop doing something.", "The company received an injunction."],
      ["arbitration", "noun", "hakamlik orqali nizoni hal qilish", "арбитраж", "A process in which an independent person settles a dispute.", "Both parties agreed to arbitration."]
    ]
  }
];

advancedSetsPart5.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 250 words loaded.");
const advancedSetsPart6 = [
  {
    name: "Culture, Arts and Literature",
    words: [
      ["aesthetic", "noun/adjective", "estetika; estetik", "эстетика; эстетический", "Relating to beauty, art or the appreciation of beauty.", "The building has considerable aesthetic value."],
      ["articulate", "verb/adjective", "aniq ifodalamoq; ravon", "чётко выражать; красноречивый", "To express thoughts clearly and effectively.", "The author articulates complex ideas clearly."],
      ["avant-garde", "adjective/noun", "yangicha; ilg'or san'at", "авангардный; авангард", "New, experimental and unconventional in art or culture.", "The exhibition featured avant-garde artists."],
      ["canonical", "adjective", "mumtoz; tan olingan", "канонический", "Widely accepted as an important or authoritative example.", "The novel is part of the canonical literature."],
      ["caricature", "noun", "karikatura", "карикатура", "A humorous or exaggerated representation of a person or thing.", "The cartoon was a political caricature."],
      ["catharsis", "noun", "ruhiy poklanish", "катарсис", "Emotional release through art or experience.", "The performance offered a sense of catharsis."],
      ["censorship", "noun", "senzura", "цензура", "The suppression or restriction of information or artistic expression.", "Censorship can limit creative freedom."],
      ["connotation", "noun", "qo'shimcha ma'no", "коннотация", "An associated or suggested meaning beyond the literal definition.", "The word carries a negative connotation."],
      ["contemporary", "adjective", "zamonaviy; hozirgi", "современный", "Belonging to the present time.", "Contemporary art often challenges conventions."],
      ["conventional", "adjective", "an'anaviy; odatiy", "традиционный; общепринятый", "Following established customs or accepted practices.", "The director rejected conventional storytelling."],
      ["depiction", "noun", "tasvir; ifoda", "изображение", "The representation of someone or something in art or writing.", "The painting offers a vivid depiction of rural life."],
      ["didactic", "adjective", "ta'limiy; nasihatgo'y", "дидактический", "Intended to teach or communicate a moral lesson.", "The novel has a strongly didactic message."],
      ["discourse", "noun", "muhokama; nutq", "дискурс; рассуждение", "Communication or discussion about a particular subject.", "The film changed public discourse about identity."],
      ["eloquence", "noun", "notiqlik; so'zamollik", "красноречие", "The ability to express ideas fluently and persuasively.", "Her eloquence impressed the audience."],
      ["epic", "noun/adjective", "epik asar; ulkan", "эпос; эпический", "A long narrative work describing heroic events.", "The poem is an epic of national history."],
      ["evocative", "adjective", "his-tuyg'u uyg'otuvchi", "вызывающий эмоции", "Creating strong memories, feelings or images.", "The music is deeply evocative."],
      ["exposition", "noun", "bayon; tushuntirish", "изложение", "A detailed explanation or presentation of an idea.", "The opening chapter provides an exposition of the setting."],
      ["figurative", "adjective", "ko'chma ma'nodagi", "переносный", "Using language symbolically rather than literally.", "The poet relies on figurative language."],
      ["genre", "noun", "janr", "жанр", "A category of artistic or literary work.", "Historical fiction is a popular literary genre."],
      ["iconography", "noun", "ramzlar tizimi", "иконография", "The use or study of visual symbols in art.", "The painting's iconography reflects religious traditions."],
      ["imagery", "noun", "obrazlilik; tasviriy ifoda", "образность", "Descriptive language that creates mental pictures.", "The writer uses powerful natural imagery."],
      ["interpretation", "noun", "talqin", "интерпретация", "An explanation of the meaning of something.", "Different readers offer different interpretations."],
      ["irony", "noun", "kinoya", "ирония", "A contrast between what is expected and what actually happens or is meant.", "The story uses irony to criticise social attitudes."],
      ["juxtaposition", "noun", "yonma-yon qarama-qarshi qo'yish", "сопоставление", "The act of placing contrasting things together.", "The juxtaposition highlights economic inequality."],
      ["lyrical", "adjective", "lirik; hissiy", "лирический", "Expressing personal emotions in a poetic or musical way.", "The novel contains lyrical descriptions of nature."],
      ["metaphorical", "adjective", "majoziy; metaforik", "метафорический", "Using a metaphor to represent an idea or experience.", "The journey is a metaphorical search for identity."],
      ["motif", "noun", "takrorlanuvchi obraz yoki g'oya", "мотив", "A recurring idea, image or element in an artistic work.", "Light is a recurring motif in the novel."],
      ["narrative", "noun/adjective", "hikoya; bayon", "повествование; повествовательный", "A story or the way events are presented.", "The narrative explores the consequences of ambition."],
      ["nuance", "noun", "nozik farq; ma'no nozikligi", "оттенок; тонкость", "A small but meaningful difference in expression or meaning.", "The translation preserves the nuances of the original."],
      ["ornate", "adjective", "bezakli; serhasham", "богато украшенный", "Highly decorated or elaborately designed.", "The palace features ornate ceilings."],
      ["parody", "noun/verb", "parodiya", "пародия", "An imitation of a work or style for humorous effect.", "The sketch is a parody of a famous drama."],
      ["protagonist", "noun", "bosh qahramon", "главный герой", "The main character in a story or play.", "The protagonist struggles with moral choices."],
      ["rhetoric", "noun", "notiqlik san'ati", "риторика", "The art of persuasive speaking or writing.", "The politician's rhetoric influenced public opinion."],
      ["satire", "noun", "hajv; satira", "сатира", "The use of humour or criticism to expose weaknesses in society.", "The novel is a satire of political corruption."],
      ["symbolism", "noun", "ramziylik", "символизм", "The use of symbols to represent deeper meanings.", "The film's symbolism invites multiple interpretations."],
      ["thematic", "adjective", "mavzuga oid", "тематический", "Relating to the central subjects or ideas of a work.", "The exhibition has a strong thematic structure."],
      ["transcend", "verb", "chegaradan oshmoq; yuksalmoq", "превосходить; выходить за пределы", "To go beyond ordinary limits or expectations.", "Great literature can transcend cultural boundaries."],
      ["vernacular", "noun/adjective", "xalq tili; mahalliy uslub", "просторечие; местный язык", "The everyday language spoken by ordinary people in a region.", "The author writes in the local vernacular."],
      ["vivid", "adjective", "jonli; yorqin", "яркий; живой", "Producing strong, clear images or impressions.", "The memoir gives a vivid account of childhood."],
      ["allegory", "noun", "majoziy hikoya", "аллегория", "A story in which characters and events represent deeper ideas.", "The novel functions as an allegory of power."],
      ["allusion", "noun", "ishora; yashirin murojaat", "аллюзия; намёк", "An indirect reference to a person, event or text.", "The poem contains an allusion to ancient mythology."],
      ["ambiguity", "noun", "ikki ma'nolilik; noaniqlik", "двусмысленность", "The quality of having more than one possible meaning.", "The ending deliberately preserves ambiguity."],
      ["archetype", "noun", "asl namuna; arxetip", "архетип", "A typical model or recurring character pattern.", "The wise mentor is a familiar literary archetype."],
      ["dissonance", "noun", "nomuvofiqlik; dissonans", "диссонанс", "A lack of harmony between ideas, sounds or elements.", "The artwork creates emotional dissonance."],
      ["intertextuality", "noun", "matnlararo bog'liqlik", "интертекстуальность", "The relationship between one text and other texts.", "The novel uses intertextuality to enrich its meaning."],
      ["paradigm", "noun", "namuna; nazariy model", "парадигма", "A framework or model for understanding something.", "The movement introduced a new artistic paradigm."],
      ["poignant", "adjective", "chuqur ta'sirli; yurakka yetib boruvchi", "трогательный; пронзительный", "Creating a strong feeling of sadness or emotion.", "The final scene is particularly poignant."],
      ["prose", "noun", "nasriy matn", "проза", "Written or spoken language in its ordinary form, not poetry.", "Her prose is clear and expressive."],
      ["reminiscence", "noun", "xotiralarni eslash", "воспоминание", "The act of remembering or describing past experiences.", "The book is filled with childhood reminiscences."],
      ["subversive", "adjective", "mavjud tartibni buzishga qaratilgan", "подрывной", "Challenging or undermining established ideas or institutions.", "The play contains subversive social commentary."]
    ]
  }
];

advancedSetsPart6.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 300 words loaded.");
const advancedSetsPart7 = [
  {
    name: "Environment, Sustainability and Global Challenges",
    words: [
      ["biodiversity", "noun", "biologik xilma-xillik", "биоразнообразие", "The variety of living organisms in an environment.", "Protecting biodiversity is essential for ecological stability."],
      ["conservation", "noun", "tabiatni muhofaza qilish", "охрана природы", "The protection of natural resources and wildlife.", "Wildlife conservation requires international cooperation."],
      ["degradation", "noun", "yomonlashuv; yemirilish", "деградация", "The gradual decline in quality or condition.", "Soil degradation threatens agricultural productivity."],
      ["deforestation", "noun", "o'rmonlarning kesilishi", "вырубка лесов", "The large-scale removal of forests.", "Deforestation contributes to habitat destruction."],
      ["desertification", "noun", "cho'llanish", "опустынивание", "The process by which fertile land becomes desert.", "Desertification affects communities in dry regions."],
      ["ecosystem", "noun", "ekotizim", "экосистема", "A community of organisms interacting with their environment.", "Every species plays a role in its ecosystem."],
      ["emissions", "noun", "chiqindilar; gaz ajralishi", "выбросы", "Gases or substances released into the atmosphere.", "Industrial emissions must be carefully monitored."],
      ["endangered", "adjective", "yo'qolib ketish xavfi ostidagi", "находящийся под угрозой исчезновения", "At risk of becoming extinct.", "Several endangered species inhabit the region."],
      ["extinction", "noun", "yo'q bo'lib ketish", "вымирание", "The complete disappearance of a species.", "Habitat loss increases the risk of extinction."],
      ["habitat", "noun", "yashash muhiti", "среда обитания", "The natural environment where an organism lives.", "Urban development can destroy natural habitats."],
      ["mitigation", "noun", "salbiy ta'sirni kamaytirish", "смягчение", "The reduction of the severity or impact of something.", "Climate mitigation requires long-term planning."],
      ["adaptation", "noun", "moslashuv", "адаптация", "The process of adjusting to new conditions.", "Climate adaptation protects vulnerable communities."],
      ["resilience", "noun", "bardoshlilik; chidamlilik", "устойчивость", "The ability to recover from difficulties or environmental changes.", "Community resilience is crucial during natural disasters."],
      ["sustainability", "noun", "barqarorlik", "устойчивость", "The ability to maintain resources and systems over time.", "Sustainability should guide economic development."],
      ["renewable", "adjective", "qayta tiklanuvchi", "возобновляемый", "Able to be naturally replaced or replenished.", "Renewable energy can reduce dependence on fossil fuels."],
      ["depletion", "noun", "kamayib ketish; tugab borish", "истощение", "The reduction of a resource through use or consumption.", "Groundwater depletion is a serious concern."],
      ["contamination", "noun", "ifloslanish", "загрязнение", "The presence of harmful substances in something.", "Water contamination poses risks to public health."],
      ["pollutant", "noun", "ifloslantiruvchi modda", "загрязнитель", "A substance that makes air, water or land harmful.", "Plastic is a persistent environmental pollutant."],
      ["overexploitation", "noun", "haddan tashqari foydalanish", "чрезмерная эксплуатация", "The excessive use of natural resources.", "Overexploitation threatens marine populations."],
      ["barren", "adjective", "hosilsiz; unumsiz", "бесплодный", "Unable to support much plant growth or production.", "The barren landscape showed signs of erosion."],
      ["ecological", "adjective", "ekologik", "экологический", "Relating to the relationships between organisms and their environment.", "The project assesses ecological consequences."],
      ["indigenous", "adjective", "tub joy aholisi yoki turlariga oid", "коренной", "Originating naturally in a particular region.", "Indigenous communities possess valuable environmental knowledge."],
      ["invasive", "adjective", "mahalliy bo'lmagan va zararli tarqaluvchi", "инвазивный", "Spreading into an area and potentially harming native species.", "Invasive plants can disrupt local ecosystems."],
      ["decarbonisation", "noun", "uglerod chiqindilarini kamaytirish", "декарбонизация", "The process of reducing carbon emissions.", "Decarbonisation is a major policy objective."],
      ["carbon-neutral", "adjective", "uglerod neytral", "углеродно-нейтральный", "Having no net carbon dioxide emissions.", "The organisation aims to become carbon-neutral."],
      ["biodegradable", "adjective", "biologik parchalanadigan", "биоразлагаемый", "Capable of breaking down naturally through biological processes.", "Biodegradable packaging may reduce persistent waste."],
      ["circular", "adjective", "aylanma; qayta foydalanishga asoslangan", "циклический", "Designed to reuse materials and minimise waste.", "A circular economy prioritises repair and recycling."],
      ["scarcity", "noun", "tanqislik", "нехватка; дефицит", "A situation in which something is insufficient or difficult to obtain.", "Water scarcity affects millions of people."],
      ["stewardship", "noun", "mas'uliyatli boshqaruv", "ответственное управление", "Responsible management and protection of resources.", "Environmental stewardship requires shared responsibility."],
      ["anthropogenic", "adjective", "inson faoliyati sababli yuzaga kelgan", "антропогенный", "Caused by human activity.", "Anthropogenic emissions contribute to climate change."],
      ["precipitation", "noun", "yog'ingarchilik", "осадки", "Rain, snow or other forms of water falling from the atmosphere.", "Annual precipitation has become less predictable."],
      ["arid", "adjective", "qurg'oqchil", "засушливый", "Having very little rainfall.", "Arid regions face particular agricultural challenges."],
      ["aquifer", "noun", "suvli yer osti qatlami", "водоносный горизонт", "An underground layer of rock that stores water.", "The town depends on a deep aquifer."],
      ["watershed", "noun", "suv yig'iladigan hudud", "водосборный бассейн", "An area of land where water drains into a common river or lake.", "Pollution can affect an entire watershed."],
      ["salinisation", "noun", "sho'rlanish", "засоление", "The accumulation of salts in soil or water.", "Poor irrigation practices can cause soil salinisation."],
      ["eutrophication", "noun", "suvning oziqa moddalari bilan ortiqcha boyishi", "эвтрофикация", "Excessive nutrients in water that can cause harmful plant growth.", "Agricultural runoff can accelerate eutrophication."],
      ["erosion", "noun", "eroziya; yemirilish", "эрозия", "The gradual wearing away of soil or rock.", "Vegetation helps prevent soil erosion."],
      ["permafrost", "noun", "doimiy muzlagan yer", "вечная мерзлота", "Ground that remains frozen for at least two consecutive years.", "Thawing permafrost can release greenhouse gases."],
      ["tipping point", "noun", "keskin burilish nuqtasi", "критическая точка", "A threshold beyond which major changes may become difficult to reverse.", "Scientists warn about potential climate tipping points."],
      ["externality", "noun", "tashqi iqtisodiy ta'sir", "внешний эффект", "A cost or benefit affecting people outside a transaction.", "Air pollution is a negative environmental externality."],
      ["intergenerational", "adjective", "avlodlararo", "межпоколенческий", "Involving or affecting different generations.", "Environmental policy should consider intergenerational fairness."],
      ["precautionary", "adjective", "ehtiyotkorlikka asoslangan", "предосторожный", "Intended to prevent harm when risks are uncertain.", "The government adopted a precautionary approach."],
      ["remediation", "noun", "zararli ta'sirni bartaraf etish", "восстановление; устранение загрязнения", "The process of correcting or removing environmental damage.", "The site requires extensive environmental remediation."],
      ["reforestation", "noun", "qayta o'rmonlashtirish", "восстановление лесов", "The process of planting trees in areas where forests were removed.", "Reforestation can restore damaged landscapes."],
      ["afforestation", "noun", "yangi o'rmon barpo etish", "лесоразведение", "The establishment of forests in areas that were not recently forested.", "Afforestation may improve local biodiversity."],
      ["transboundary", "adjective", "chegaralararo", "трансграничный", "Extending across or involving national borders.", "Transboundary pollution requires joint action."],
      ["vulnerability", "noun", "zaiflik; himoyasizlik", "уязвимость", "The condition of being exposed to possible harm.", "Poor communities often face greater climate vulnerability."],
      ["decarbonise", "verb", "uglerod chiqindilarini kamaytirmoq", "декарбонизировать", "To reduce the amount of carbon released by an activity or system.", "Industries must decarbonise their operations."],
      ["overconsumption", "noun", "ortiqcha iste'mol", "чрезмерное потребление", "The use of more resources than is necessary or sustainable.", "Overconsumption places pressure on natural systems."],
      ["interdependence", "noun", "o'zaro bog'liqlik", "взаимозависимость", "A situation in which different things depend on each other.", "Global environmental challenges demonstrate our interdependence."]
    ]
  }
];

advancedSetsPart7.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 350 words loaded.");
const advancedSetsPart8 = [
  {
    name: "Economics, Finance and Development",
    words: [
      ["macroeconomics", "noun", "makroiqtisodiyot", "макроэкономика", "The study of an economy as a whole.", "Macroeconomics examines inflation and national growth."],
      ["microeconomics", "noun", "mikroiqtisodiyot", "микроэкономика", "The study of individual consumers, firms and markets.", "Microeconomics explores how businesses set prices."],
      ["fiscal", "adjective", "moliyaviy; fiskal", "финансовый; фискальный", "Relating to government revenue, spending and taxation.", "Fiscal policy can influence economic activity."],
      ["monetary", "adjective", "pul-kreditga oid", "денежно-кредитный", "Relating to money supply and interest rates.", "Monetary policy is managed by the central bank."],
      ["inflationary", "adjective", "inflyatsion", "инфляционный", "Likely to cause or contribute to rising prices.", "Excessive demand can create inflationary pressure."],
      ["deflation", "noun", "deflyatsiya", "дефляция", "A sustained decrease in the general price level.", "Deflation can discourage consumer spending."],
      ["recession", "noun", "iqtisodiy tanazzul", "рецессия", "A significant decline in economic activity.", "The country entered a prolonged recession."],
      ["stagnation", "noun", "turg'unlik", "стагнация", "A period of little or no economic growth.", "Wage stagnation has affected household incomes."],
      ["volatility", "noun", "o'zgaruvchanlik", "волатильность", "The tendency of prices or values to change rapidly.", "Currency volatility creates uncertainty for businesses."],
      ["liquidity", "noun", "likvidlik", "ликвидность", "The ease with which an asset can be converted into cash.", "The company experienced a temporary liquidity problem."],
      ["solvency", "noun", "to'lovga qobiliyatlilik", "платёжеспособность", "The ability to meet long-term financial obligations.", "Auditors examined the firm's long-term solvency."],
      ["insolvency", "noun", "to'lovga qobiliyatsizlik", "неплатёжеспособность", "The inability to pay debts when they become due.", "The business faced insolvency after years of losses."],
      ["collateral", "noun", "garov", "залог", "An asset pledged as security for a loan.", "The bank requested property as collateral."],
      ["leverage", "noun/verb", "moliyaviy yelkama; imkoniyatdan foydalanmoq", "финансовый рычаг; использовать", "The use of borrowed money or resources to increase potential returns.", "The firm used leverage to finance its expansion."],
      ["diversification", "noun", "diversifikatsiya", "диверсификация", "The process of spreading activities or investments across different areas.", "Diversification can reduce dependence on one market."],
      ["depreciation", "noun", "qiymatning pasayishi", "амортизация; обесценивание", "A reduction in the value of an asset or currency.", "Currency depreciation increased import costs."],
      ["appreciation", "noun", "qiymatning oshishi", "удорожание; повышение стоимости", "An increase in the value of an asset or currency.", "The currency experienced gradual appreciation."],
      ["disparity", "noun", "tafovut; nomutanosiblik", "неравенство; различие", "A significant difference between two or more things.", "Income disparity remains a major policy concern."],
      ["redistribution", "noun", "qayta taqsimlash", "перераспределение", "The transfer of resources or wealth between groups.", "Taxation can support the redistribution of income."],
      ["austerity", "noun", "tejamkorlik siyosati", "политика жёсткой экономии", "Policies that reduce government spending to control public debt.", "Austerity measures affected public services."],
      ["subsidy", "noun", "subsidiya", "субсидия", "Financial support provided by a government or organisation.", "The government introduced an agricultural subsidy."],
      ["tariff", "noun", "boj tarifi", "тариф; пошлина", "A tax imposed on imported or exported goods.", "Higher tariffs increased the cost of imported products."],
      ["quota", "noun", "kvota; belgilangan miqdor", "квота", "An official limit on the quantity of something.", "The agreement established an import quota."],
      ["liberalisation", "noun", "erkinlashtirish", "либерализация", "The removal of restrictions from an economic system.", "Market liberalisation attracted foreign investment."],
      ["privatisation", "noun", "xususiylashtirish", "приватизация", "The transfer of state-owned assets to private ownership.", "Privatisation transformed the telecommunications sector."],
      ["nationalisation", "noun", "davlat tasarrufiga o'tkazish", "национализация", "The transfer of private assets into government ownership.", "Nationalisation changed the structure of the industry."],
      ["deregulation", "noun", "davlat nazoratini kamaytirish", "дерегулирование", "The reduction or removal of government rules in an industry.", "Deregulation encouraged competition in the sector."],
      ["monopoly", "noun", "monopoliya", "монополия", "A market situation dominated by a single supplier.", "The regulator investigated the company's monopoly."],
      ["oligopoly", "noun", "oligopoliya", "олигополия", "A market controlled by a small number of large firms.", "The airline industry can resemble an oligopoly."],
      ["cartel", "noun", "kartel", "картель", "A group of businesses that coordinate to control a market.", "Competition authorities investigated the alleged cartel."],
      ["externality", "noun", "tashqi ta'sir", "внешний эффект", "A cost or benefit affecting people outside a transaction.", "Pollution is a negative economic externality."],
      ["productivity", "noun", "mehnat unumdorligi", "производительность", "The amount of output produced relative to resources used.", "Investment in education can improve productivity."],
      ["entrepreneurship", "noun", "tadbirkorlik", "предпринимательство", "The activity of creating and developing businesses.", "Entrepreneurship can generate employment opportunities."],
      ["capitalisation", "noun", "kapitallashtirish", "капитализация", "The total value of a company's shares or the process of providing capital.", "The firm's market capitalisation increased."],
      ["expenditure", "noun", "xarajat; sarf", "расходы", "Money spent by an individual, organisation or government.", "Public expenditure on education increased."],
      ["revenue", "noun", "daromad; tushum", "доход; выручка", "Income generated by business activities or government sources.", "Tourism is a major source of revenue."],
      ["deficit", "noun", "taqchillik", "дефицит", "The amount by which spending exceeds income.", "The government announced measures to reduce the deficit."],
      ["surplus", "noun", "ortiqcha mablag'; profitsit", "профицит; излишек", "An amount remaining after expenses or requirements are met.", "The country recorded a trade surplus."],
      ["debt-to-GDP", "noun", "qarzning YaIMga nisbati", "отношение долга к ВВП", "A measure comparing a country's debt with its economic output.", "Analysts monitor the debt-to-GDP ratio."],
      ["benchmark", "noun", "mezon; taqqoslash ko'rsatkichi", "ориентир; эталон", "A standard used to evaluate performance.", "The index serves as a benchmark for investors."],
      ["underwriting", "noun", "moliyaviy tavakkalni baholash", "андеррайтинг", "The process of assessing and accepting financial risk.", "The bank completed the underwriting process."],
      ["amortisation", "noun", "qarzni bosqichma-bosqich to'lash", "амортизация; погашение", "The gradual repayment of a loan or allocation of an asset's cost.", "The loan has a fixed amortisation schedule."],
      ["capital flight", "noun", "kapitalning mamlakatdan chiqib ketishi", "бегство капитала", "The movement of money out of a country due to economic or political concerns.", "Political instability can accelerate capital flight."],
      ["purchasing power", "noun", "xarid qobiliyati", "покупательная способность", "The amount of goods and services money can buy.", "Inflation reduces household purchasing power."],
      ["human capital", "noun", "inson kapitali", "человеческий капитал", "The knowledge, skills and abilities possessed by people.", "Education is an investment in human capital."],
      ["economies of scale", "noun", "ishlab chiqarish ko'lamidan tejamkorlik", "экономия от масштаба", "Cost advantages gained through producing on a larger scale.", "The manufacturer benefits from economies of scale."],
      ["comparative advantage", "noun", "nisbiy ustunlik", "сравнительное преимущество", "The ability to produce something at a lower opportunity cost than another producer.", "Trade can benefit countries with comparative advantages."],
      ["structural adjustment", "noun", "tarkibiy iqtisodiy islohot", "структурная перестройка", "Major economic changes intended to improve an economy's performance.", "The country introduced a structural adjustment programme."],
      ["inclusive growth", "noun", "inklyuziv iqtisodiy o'sish", "инклюзивный рост", "Economic growth whose benefits are shared across society.", "Inclusive growth can reduce social inequality."],
      ["socioeconomic", "adjective", "ijtimoiy-iqtisodiy", "социально-экономический", "Relating to social conditions and economic factors.", "The study examined socioeconomic inequalities."]
    ]
  }
];

advancedSetsPart8.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 400 words loaded.");
const advancedSetsPart9 = [
  {
    name: "Psychology, Cognition and Human Relationships",
    words: [
      ["cognition", "noun", "bilish jarayoni", "познание", "The mental processes involved in acquiring and understanding knowledge.", "Sleep plays an important role in cognition."],
      ["perception", "noun", "idrok", "восприятие", "The way someone understands or interprets information.", "Personal experience can influence perception."],
      ["consciousness", "noun", "ong", "сознание", "The state of being aware of oneself and one's surroundings.", "The study examines human consciousness."],
      ["subconscious", "noun/adjective", "ongsiz ong; ong osti", "подсознание; подсознательный", "The part of the mind that influences thoughts without full awareness.", "Subconscious beliefs can influence behaviour."],
      ["introspection", "noun", "o'zini tahlil qilish", "самоанализ", "The examination of one's own thoughts and feelings.", "Introspection helped her understand her motivations."],
      ["self-awareness", "noun", "o'zini anglash", "самосознание", "The ability to recognise one's own emotions and behaviour.", "Self-awareness can improve decision-making."],
      ["empathy", "noun", "hamdardlik; boshqani tushunish", "эмпатия", "The ability to understand another person's feelings.", "Empathy is essential in effective communication."],
      ["compassion", "noun", "rahmdillik", "сострадание", "Concern for the suffering of others and a desire to help.", "Compassion can strengthen social relationships."],
      ["altruism", "noun", "fidoyilik; beg'araz yordam", "альтруизм", "Concern for the well-being of others without expecting personal gain.", "Volunteering is often motivated by altruism."],
      ["resilience", "noun", "ruhiy bardoshlilik", "психологическая устойчивость", "The ability to recover and adapt after difficulties.", "Resilience helps people manage challenging situations."],
      ["cognitive", "adjective", "bilishga oid", "когнитивный", "Relating to thinking, learning and understanding.", "The research explores cognitive development."],
      ["cognitive bias", "noun", "fikrlashdagi og'ish", "когнитивное искажение", "A systematic pattern of thinking that can lead to inaccurate judgement.", "Cognitive bias may affect how evidence is evaluated."],
      ["heuristic", "noun/adjective", "soddalashtirilgan fikrlash usuli", "эвристика", "A practical mental shortcut used to make decisions.", "People often rely on heuristics when time is limited."],
      ["rationality", "noun", "oqilonalik", "рациональность", "The quality of making decisions based on reason and evidence.", "The experiment examined economic rationality."],
      ["irrational", "adjective", "mantiqsiz", "иррациональный", "Not based on reason or logical thinking.", "Fear can sometimes produce irrational decisions."],
      ["motivation", "noun", "rag'bat; motivatsiya", "мотивация", "The internal or external reason for taking action.", "Intrinsic motivation can support long-term learning."],
      ["intrinsic", "adjective", "ichki; o'zidan kelib chiqadigan", "внутренний", "Existing within a person or thing rather than coming from outside.", "Curiosity is an intrinsic source of motivation."],
      ["extrinsic", "adjective", "tashqi omilga bog'liq", "внешний", "Coming from an external source rather than within.", "Extrinsic rewards may influence behaviour."],
      ["reinforcement", "noun", "mustahkamlash; rag'batlantirish", "подкрепление", "Something that strengthens or encourages a behaviour.", "Positive reinforcement can encourage participation."],
      ["conditioning", "noun", "shartli o'rganish", "обусловливание", "Learning through associations or repeated experiences.", "Classical conditioning is studied in psychology."],
      ["attachment", "noun", "hissiy bog'lanish", "привязанность", "An emotional bond between people.", "Early attachment can influence later relationships."],
      ["interpersonal", "adjective", "shaxslararo", "межличностный", "Relating to interactions between people.", "Interpersonal skills are valuable in the workplace."],
      ["intrapersonal", "adjective", "shaxsning ichki dunyosiga oid", "внутриличностный", "Relating to a person's internal thoughts and feelings.", "Intrapersonal awareness supports personal development."],
      ["assertiveness", "noun", "o'z fikrini ishonch bilan bildirish", "уверенность в отстаивании своих прав", "The ability to express opinions confidently and respectfully.", "Assertiveness can improve workplace communication."],
      ["vulnerability", "noun", "zaiflik; ochiqlik", "уязвимость", "The state of being emotionally or physically exposed to possible harm.", "Acknowledging vulnerability can strengthen trust."],
      ["ambivalence", "noun", "ikki xil qarash; ikkilanish", "двойственность; противоречивость", "The experience of having conflicting feelings about something.", "She felt ambivalence about the opportunity."],
      ["resentment", "noun", "xafagarchilik; alam", "обида; негодование", "A feeling of bitterness caused by unfair treatment.", "Unresolved resentment can damage relationships."],
      ["hostility", "noun", "dushmanlik", "враждебность", "Unfriendly or antagonistic behaviour.", "The disagreement gradually developed into hostility."],
      ["affinity", "noun", "yaqinlik; moyillik", "сходство; близость", "A natural liking or connection with someone or something.", "He has a strong affinity for literature."],
      ["alienation", "noun", "begonalashuv", "отчуждение", "The feeling of being isolated or disconnected from others.", "Social exclusion can contribute to alienation."],
      ["conformity", "noun", "moslashish; bir xil yo'l tutish", "конформизм", "Behaviour that follows the standards or expectations of a group.", "Social conformity can influence individual choices."],
      ["nonconformity", "noun", "qoidalarga ko'r-ko'rona bo'ysunmaslik", "нонконформизм", "The refusal to follow established customs or expectations.", "Nonconformity sometimes encourages creative thinking."],
      ["stereotype", "noun", "qolipdagi tasavvur", "стереотип", "An oversimplified belief about a particular group.", "Stereotypes can lead to unfair assumptions."],
      ["prejudice", "noun", "oldindan shakllangan salbiy fikr", "предубеждение", "An unfair opinion formed without sufficient knowledge or experience.", "Education can help challenge prejudice."],
      ["self-esteem", "noun", "o'ziga bo'lgan hurmat", "самооценка", "A person's overall sense of personal worth.", "Constructive feedback can support healthy self-esteem."],
      ["identity", "noun", "o'zlik; shaxsiy identifikatsiya", "идентичность", "The characteristics and beliefs that define a person or group.", "Cultural identity can shape personal experiences."],
      ["intimacy", "noun", "yaqinlik; ishonchli munosabat", "близость; доверительность", "A close personal connection involving trust and understanding.", "Honest communication can build emotional intimacy."],
      ["reciprocity", "noun", "o'zaro munosabat; o'zaro javob", "взаимность", "The practice of exchanging benefits or responding in a similar way.", "Trust often develops through reciprocity."],
      ["manipulation", "noun", "boshqalarni o'z manfaatiga boshqarish", "манипуляция", "The act of influencing someone unfairly for personal advantage.", "The study explored emotional manipulation."],
      ["persuasion", "noun", "ishontirish", "убеждение", "The process of influencing someone's beliefs or actions.", "Effective persuasion requires credible evidence."],
      ["deception", "noun", "aldash; yolg'on", "обман", "The act of making someone believe something untrue.", "The research examined the psychology of deception."],
      ["cognitive dissonance", "noun", "fikrlar o'rtasidagi ichki ziddiyat", "когнитивный диссонанс", "Mental discomfort caused by conflicting beliefs or actions.", "Cognitive dissonance can lead people to reconsider their beliefs."],
      ["metacognition", "noun", "o'z fikrlash jarayonini anglash", "метапознание", "Awareness and understanding of one's own thinking processes.", "Metacognition can improve independent learning."],
      ["neuroplasticity", "noun", "miyaning moslashuvchanligi", "нейропластичность", "The brain's ability to change and adapt through experience.", "Neuroplasticity allows the brain to develop new connections."],
      ["mindfulness", "noun", "ongli ravishda hozirgi lahzaga e'tibor", "осознанность", "The practice of paying attention to the present moment.", "Mindfulness encourages awareness of everyday experiences."],
      ["rumination", "noun", "bir fikrni qayta-qayta o'ylash", "навязчивое обдумывание", "Repeatedly thinking about the same issue or experience.", "Rumination can make problem-solving more difficult."],
      ["catharsis", "noun", "hissiy yengillik", "катарсис", "The release of strong or difficult emotions.", "Writing can provide a sense of catharsis."],
      ["predisposition", "noun", "oldindan moyillik", "предрасположенность", "A tendency to behave or respond in a particular way.", "Genetics may contribute to a predisposition toward certain conditions."],
      ["temperament", "noun", "mijoz; tabiiy fe'l-atvor", "темперамент", "A person's natural pattern of emotional responses.", "Temperament can influence how people respond to change."],
      ["disposition", "noun", "tabiiy fe'l-atvor; moyillik", "склад характера; склонность", "A person's usual attitude or tendency to behave in a certain way.", "She has a calm and cooperative disposition."]
    ]
  }
];

advancedSetsPart9.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 450 words loaded.");
const advancedSetsPart10 = [
  {
    name: "Advanced Academic Expressions and Nuanced Vocabulary",
    words: [
      ["ubiquitous", "adjective", "hamma joyda mavjud", "повсеместный", "Present or found everywhere.", "Digital technology has become ubiquitous."],
      ["pervasive", "adjective", "keng tarqalgan; chuqur singib ketgan", "всеобъемлющий; широко распространённый", "Spreading throughout every part of something.", "The influence of social media is pervasive."],
      ["inherent", "adjective", "ajralmas; tabiatan mavjud", "присущий; неотъемлемый", "Existing as a natural or essential part of something.", "Every investment involves inherent risks."],
      ["intricate", "adjective", "murakkab; nozik tuzilgan", "сложный; замысловатый", "Very complicated or detailed.", "The researchers examined an intricate relationship."],
      ["meticulous", "adjective", "o'ta sinchkov", "тщательный; скрупулёзный", "Extremely careful and attentive to detail.", "The report required meticulous analysis."],
      ["ambiguous", "adjective", "noaniq; ikki ma'noli", "неоднозначный", "Having more than one possible meaning.", "The instructions were deliberately ambiguous."],
      ["unequivocal", "adjective", "aniq; shubhasiz", "недвусмысленный", "Leaving no doubt or uncertainty.", "The evidence provided unequivocal support."],
      ["ostensibly", "adverb", "tashqi ko'rinishidan; go'yoki", "якобы; предположительно", "Apparently or seemingly, although the reality may differ.", "The policy was ostensibly designed to improve efficiency."],
      ["inadvertently", "adverb", "beixtiyor; bilmasdan", "непреднамеренно", "Without intending to do something.", "The researcher inadvertently omitted an important detail."],
      ["notwithstanding", "preposition/adverb", "shunga qaramay", "несмотря на", "Despite something or in spite of it.", "Notwithstanding the challenges, the project succeeded."],
      ["albeit", "conjunction", "garchi; bo'lsa-da", "хотя; пусть и", "Although or even though.", "The proposal was accepted, albeit with several changes."],
      ["henceforth", "adverb", "bundan buyon", "впредь", "From this point forward.", "The revised guidelines will apply henceforth."],
      ["thereby", "adverb", "shu orqali; natijada", "тем самым", "As a result of that action or situation.", "The reform reduced costs, thereby improving efficiency."],
      ["whereby", "adverb", "shu orqali; unga ko'ra", "посредством чего", "By which or through which.", "They introduced a system whereby students could submit work online."],
      ["conversely", "adverb", "aksincha", "напротив", "Introducing a statement that is the opposite of another.", "Some regions experienced growth; conversely, others faced decline."],
      ["ostensible", "adjective", "ko'rinib turgan; tashqi", "мнимый; кажущийся", "Appearing to be true, but not necessarily being so.", "The ostensible purpose of the meeting was consultation."],
      ["plausible", "adjective", "ishonarli; ehtimolga yaqin", "правдоподобный", "Seeming reasonable or likely to be true.", "The researchers proposed a plausible explanation."],
      ["tenable", "adjective", "asoslab himoya qilish mumkin bo'lgan", "обоснованный; защищаемый", "Able to be maintained or defended with reason.", "The argument is no longer tenable."],
      ["untenable", "adjective", "himoya qilib bo'lmaydigan", "несостоятельный", "Impossible to justify or maintain reasonably.", "The original assumption became untenable."],
      ["contentious", "adjective", "bahsli; tortishuvli", "спорный", "Causing disagreement or argument.", "The issue remains highly contentious."],
      ["salient", "adjective", "eng muhim; ko'zga tashlanadigan", "наиболее важный; заметный", "The most noticeable or important feature.", "The report identifies three salient factors."],
      ["pertinent", "adjective", "aloqador; tegishli", "относящийся к делу", "Directly relevant to the matter being discussed.", "Please include only pertinent information."],
      ["tangible", "adjective", "aniq; sezilarli; moddiy", "осязаемый; ощутимый", "Clear, real or capable of being measured or touched.", "The programme produced tangible benefits."],
      ["intangible", "adjective", "moddiy bo'lmagan; ko'zga ko'rinmas", "неосязаемый", "Existing without a physical form.", "Trust is an intangible but valuable asset."],
      ["discrepancy", "noun", "nomuvofiqlik; tafovut", "расхождение; несоответствие", "A difference between two things that should match.", "The auditor discovered a discrepancy in the records."],
      ["inconsistency", "noun", "nomuvofiqlik; izchillik yo'qligi", "непоследовательность", "A lack of agreement or logical consistency.", "The study revealed an inconsistency in the findings."],
      ["corroborate", "verb", "dalillar bilan tasdiqlamoq", "подтверждать", "To support a statement with additional evidence.", "Independent data corroborated the conclusion."],
      ["substantiate", "verb", "asoslab isbotlamoq", "подтверждать; обосновывать", "To provide evidence that supports a claim.", "The author failed to substantiate the allegation."],
      ["refute", "verb", "rad etmoq; inkor qilmoq", "опровергать", "To prove that an argument or claim is incorrect.", "The findings refute the earlier assumption."],
      ["reconcile", "verb", "muvofiqlashtirmoq; yarashtirmoq", "согласовывать; примирять", "To make two ideas or situations compatible.", "The researcher attempted to reconcile conflicting results."],
      ["elucidate", "verb", "aniqlashtirmoq; tushuntirmoq", "разъяснять", "To make something easier to understand.", "The professor elucidated the underlying theory."],
      ["delineate", "verb", "aniq chegaralab ko'rsatmoq", "очерчивать; описывать", "To describe or define something precisely.", "The report delineates the responsibilities of each department."],
      ["extrapolate", "verb", "mavjud ma'lumotdan xulosa chiqarmoq", "экстраполировать", "To estimate unknown information using existing data.", "Analysts extrapolated future trends from historical figures."],
      ["synthesize", "verb", "birlashtirib umumiy xulosa chiqarmoq", "синтезировать", "To combine different ideas or information into a whole.", "The essay synthesizes findings from several studies."],
      ["scrutinise", "verb", "sinchiklab tekshirmoq", "тщательно изучать", "To examine something very carefully.", "The committee scrutinised the proposed changes."],
      ["disseminate", "verb", "keng tarqatmoq", "распространять", "To distribute information widely.", "Universities disseminate research through academic publications."],
      ["circumvent", "verb", "aylanib o'tmoq; chetlab o'tmoq", "обходить", "To find a way around a rule or obstacle.", "The company attempted to circumvent the regulations."],
      ["preclude", "verb", "imkon bermaslik; oldini olmoq", "исключать; предотвращать", "To prevent something from happening or being possible.", "The lack of evidence does not preclude further investigation."],
      ["exacerbate", "verb", "yanada yomonlashtirmoq", "усугублять", "To make a problem or situation worse.", "Poor planning may exacerbate existing difficulties."],
      ["ameliorate", "verb", "yaxshilamoq; yengillashtirmoq", "улучшать; смягчать", "To make a difficult situation better.", "The new policy aims to ameliorate social inequalities."],
      ["mitigate", "verb", "salbiy ta'sirni kamaytirmoq", "смягчать; уменьшать", "To make something less harmful or severe.", "Early intervention can mitigate potential risks."],
      ["underscore", "verb", "ta'kidlamoq; alohida ko'rsatmoq", "подчёркивать", "To emphasise the importance of something.", "The results underscore the need for reform."],
      ["exemplify", "verb", "namuna bo'lmoq; misol bilan ko'rsatmoq", "служить примером", "To be a clear example of something.", "The case exemplifies the challenges of globalisation."],
      ["constrain", "verb", "cheklamoq", "ограничивать", "To restrict or limit someone's actions or possibilities.", "Limited resources constrain further development."],
      ["facilitate", "verb", "osonlashtirmoq; yordam bermoq", "способствовать; облегчать", "To make an action or process easier.", "Technology can facilitate international collaboration."],
      ["incentivise", "verb", "rag'batlantirmoq", "стимулировать", "To encourage an action by offering a reward or benefit.", "The scheme aims to incentivise innovation."],
      ["juxtapose", "verb", "yonma-yon qo'yib taqqoslamoq", "сопоставлять", "To place two things together to highlight their differences.", "The author juxtaposes wealth and poverty."],
      ["differentiate", "verb", "farqlamoq", "различать", "To recognise or show the difference between things.", "The analysis differentiates correlation from causation."],
      ["substantive", "adjective", "muhim; mazmunli", "существенный; содержательный", "Important, meaningful or relating to the main substance of something.", "The negotiations resulted in substantive progress."]
    ]
  }
];

advancedSetsPart10.forEach(set => {
  window.VOCAB_SETS.push(
    createVocabSet("Advanced", set.name, set.words)
  );
});

console.log("EIZ Advanced vocabulary: 500 words loaded.");