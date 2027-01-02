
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
