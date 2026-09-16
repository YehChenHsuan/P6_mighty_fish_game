/**
 * ALICE ESL Phonics P6 - 大魚吃小魚英文冒險題庫 (data.js)
 * 課本學習範圍：Page 04 - 12
 * 主題：Consonants (Nn, Vv, Xx, Zz) & Pets
 */

window.BOOK_ID = "P6";
const FISH_QUESTIONS = [
  {
    "id": "fish-qa-1",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Do you have a pet?",
    "questionZh": "你有一隻寵物嗎？",
    "speechText": "Do you have a pet?",
    "options": [
      "Yes, I do.",
      "No, I don't.",
      "Yes, it dog."
    ],
    "correct": "Yes, I do.",
    "audioFallback": "P6_flashcards_audios/P6_dog.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  },
  {
    "id": "fish-qa-2",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Can the fox hide in the box?",
    "questionZh": "狐狸會躲進盒子裡嗎？",
    "speechText": "Can the fox hide in the box?",
    "options": [
      "Yes, it can.",
      "No, it can't.",
      "Yes, it net."
    ],
    "correct": "Yes, it can.",
    "audioFallback": "P6_flashcards_audios/P6_fox.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  },
  {
    "id": "fish-qa-3",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "type": "PHONICS",
    "questionEn": "Which word begins with the letter NN?",
    "questionZh": "哪一個單字是 Nn 開頭？",
    "speechText": "Which word begins with the letter NN?",
    "options": [
      "nest",
      "fox",
      "box"
    ],
    "correct": "nest",
    "audioFallback": "P6_flashcards_audios/P6_nest.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  },
  {
    "id": "fish-qa-4",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "type": "PHONICS",
    "questionEn": "Which word begins with the letter FF?",
    "questionZh": "哪一個單字是 Ff 開頭？",
    "speechText": "Which word begins with the letter FF?",
    "options": [
      "fox",
      "nest",
      "bunny"
    ],
    "correct": "fox",
    "audioFallback": "P6_flashcards_audios/P6_fox.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  },
  {
    "id": "fish-qa-5",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Which word ends with sound x?",
    "questionZh": "哪一個單字是 x 結尾？",
    "speechText": "Which word ends with sound x?",
    "options": [
      "box",
      "big",
      "dog"
    ],
    "correct": "box",
    "audioFallback": "P6_flashcards_audios/P6_box.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  },
  {
    "id": "fish-qa-6",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Which word rhymes with pat?",
    "questionZh": "哪一個單字與 pat 押韻？",
    "speechText": "Which word rhymes with pat?",
    "options": [
      "mat",
      "pen",
      "dog"
    ],
    "correct": "mat",
    "audioFallback": "P6_flashcards_audios/P6_mat.mp3",
    "theme": "Consonants (Nn, Vv, Xx, Zz) & Pets"
  }
];

if (typeof window !== "undefined") {
  window.FISH_QUESTIONS = FISH_QUESTIONS;
  window.P6_FISH_QUESTIONS = FISH_QUESTIONS;
  window.P1_FISH_QUESTIONS = FISH_QUESTIONS;
  window[`${window.BOOK_ID}_FISH_QUESTIONS`] = FISH_QUESTIONS;
}
