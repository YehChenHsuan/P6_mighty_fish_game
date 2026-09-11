/**
 * ALICE ESL Phonics P6 - Mighty Fish 3D 海底探險題庫資料
 * 課本學習範圍：Page 04 - 12
 * 主題：Consonants (Nn, Vv, Xx, Zz) & CVC Word Families
 */

const P6_FISH_QUESTIONS = [
  {
    "id": "fish-qa-1",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Can the fox hide in the box?",
    "questionZh": "狐狸會躲進盒子裡嗎？",
    "speechText": "Can the fox hide in the box?",
    "options": [
      "Yes, it can.",
      "No, it can't.",
      "Yes, it six."
    ],
    "correct": "Yes, it can.",
    "audioFallback": "P6_flashcards_audios/P6_fox.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-2",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Can the vet help animals?",
    "questionZh": "獸醫能幫助動物嗎？",
    "speechText": "Can the vet help animals?",
    "options": [
      "Yes, he can.",
      "No, he can't.",
      "No, it van."
    ],
    "correct": "Yes, he can.",
    "audioFallback": "P6_flashcards_audios/P6_vet.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-3",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Which word begins with Vv?",
    "questionZh": "哪一個單字是 Vv 開頭？",
    "speechText": "Which word begins with Vv?",
    "options": [
      "van",
      "fox",
      "zebra"
    ],
    "correct": "van",
    "audioFallback": "P6_flashcards_audios/P6_van.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-4",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Which word begins with Zz?",
    "questionZh": "哪一個單字是 Zz 開頭？",
    "speechText": "Which word begins with Zz?",
    "options": [
      "zebra",
      "nest",
      "vase"
    ],
    "correct": "zebra",
    "audioFallback": "P6_flashcards_audios/P6_zebra.mp3",
    "voiceType": "speech"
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
      "bed"
    ],
    "correct": "box",
    "audioFallback": "P6_flashcards_audios/P6_box.mp3",
    "voiceType": "speech"
  },
  {
    "id": "fish-qa-6",
    "type": "QA",
    "source": "ALICE ESL Phonics P6 Page 04 - 12",
    "questionEn": "Which word rhymes with cat?",
    "questionZh": "哪一個單字與 cat 押韻？",
    "speechText": "Which word rhymes with cat?",
    "options": [
      "hat",
      "pen",
      "dog"
    ],
    "correct": "hat",
    "audioFallback": "P6_flashcards_audios/P6_hat.mp3",
    "voiceType": "speech"
  }
];

if (typeof window !== "undefined") {
  window.P1_FISH_QUESTIONS = P6_FISH_QUESTIONS;
  window.P6_FISH_QUESTIONS = P6_FISH_QUESTIONS;
  window.P1_QUESTIONS_DATA = P6_FISH_QUESTIONS;
  window.P6_QUESTIONS_DATA = P6_FISH_QUESTIONS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    P1_FISH_QUESTIONS: P6_FISH_QUESTIONS,
    P6_FISH_QUESTIONS,
    P1_QUESTIONS_DATA: P6_FISH_QUESTIONS
  };
}
