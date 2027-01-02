
window.VOCAB_SETS = [];

function createVocabSet(level, name, words) {
  return {
    level,
    name,
    words: words.map(w => ({
      word: w[0],
      type: w[1],
      uz: w[2],
      ru: w[3],
      definition: w[4],
      example: w[5]
    }))
  };
}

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
