export interface Hymn {
  id: number;
  title: string;
  number: string;
  category: string;
  author: string;
  composer: string;
  year: string;
  meter: string;
  key: string;
  lyrics: string[];
  verses: Verse[];
  scripture: string;
  theme: string[];
}

export interface Verse {
  number: number;
  text: string;
}

export const hymns: Hymn[] = [
  {
    id: 1,
    title: "A Mighty Fortress Is Our God",
    number: "1",
    category: "Reformation",
    author: "Martin Luther",
    composer: "Martin Luther",
    year: "1529",
    meter: "8.7.8.7.6.6.6.7",
    key: "C Major",
    lyrics: [
      "A mighty fortress is our God, a bulwark never failing;",
      "Our helper He, amid the flood of mortal ills prevailing:",
      "For still our ancient foe doth seek to work us woe;",
      "His craft and power are great, and, armed with cruel hate,",
      "On earth is not his equal."
    ],
    verses: [
      {
        number: 1,
        text: "A mighty fortress is our God, a bulwark never failing;\nOur helper He, amid the flood of mortal ills prevailing:\nFor still our ancient foe doth seek to work us woe;\nHis craft and power are great, and, armed with cruel hate,\nOn earth is not his equal."
      },
      {
        number: 2,
        text: "Did we in our own strength confide, our striving would be losing;\nWere not the right Man on our side, the Man of God's own choosing:\nDost ask who that may be? Christ Jesus, it is He;\nLord Sabaoth His Name, from age to age the same,\nAnd He must win the battle."
      },
      {
        number: 3,
        text: "And though this world, with devils filled, should threaten to undo us,\nWe will not fear, for God hath willed His truth to triumph through us:\nThe Prince of Darkness grim, we tremble not for him;\nHis rage we can endure, for lo, his doom is sure,\nOne little word shall fell him."
      },
      {
        number: 4,
        text: "That word above all earthly powers, no thanks to them, abideth;\nThe Spirit and the gifts are ours through Him Who with us sideth:\nLet goods and kindred go, this mortal life also;\nThe body they may kill: God's truth abideth still,\nHis kingdom is forever."
      }
    ],
    scripture: "Psalm 46:1-3",
    theme: ["Faith", "Protection", "Reformation", "Victory"]
  },
  {
    id: 2,
    title: "Amazing Grace",
    number: "2",
    category: "Grace",
    author: "John Newton",
    composer: "Traditional",
    year: "1779",
    meter: "8.6.8.6",
    key: "G Major",
    lyrics: [
      "Amazing grace! How sweet the sound",
      "That saved a wretch like me!",
      "I once was lost, but now am found;",
      "Was blind, but now I see."
    ],
    verses: [
      {
        number: 1,
        text: "Amazing grace! How sweet the sound\nThat saved a wretch like me!\nI once was lost, but now am found;\nWas blind, but now I see."
      },
      {
        number: 2,
        text: "'Twas grace that taught my heart to fear,\nAnd grace my fears relieved;\nHow precious did that grace appear\nThe hour I first believed."
      },
      {
        number: 3,
        text: "Through many dangers, toils and snares,\nI have already come;\n'Tis grace hath brought me safe thus far,\nAnd grace will lead me home."
      },
      {
        number: 4,
        text: "When we've been there ten thousand years,\nBright shining as the sun,\nWe've no less days to sing God's praise\nThan when we'd first begun."
      }
    ],
    scripture: "Ephesians 2:8-9",
    theme: ["Grace", "Salvation", "Redemption", "Faith"]
  },
  {
    id: 3,
    title: "How Great Thou Art",
    number: "3",
    category: "Praise",
    author: "Carl Boberg",
    composer: "Traditional Swedish",
    year: "1885",
    meter: "11.10.11.10 with refrain",
    key: "Bb Major",
    lyrics: [
      "O Lord my God, when I in awesome wonder",
      "Consider all the worlds Thy hands have made;",
      "I see the stars, I hear the rolling thunder,",
      "Thy power throughout the universe displayed."
    ],
    verses: [
      {
        number: 1,
        text: "O Lord my God, when I in awesome wonder\nConsider all the worlds Thy hands have made;\nI see the stars, I hear the rolling thunder,\nThy power throughout the universe displayed.\n\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art.\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art!"
      },
      {
        number: 2,
        text: "When through the woods and forest glades I wander,\nAnd hear the birds sing sweetly in the trees.\nWhen I look down, from lofty mountain grandeur\nAnd see the brook, and feel the gentle breeze.\n\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art.\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art!"
      },
      {
        number: 3,
        text: "And when I think, that God, His Son not sparing;\nSent Him to die, I scarce can take it in;\nThat on the Cross, my burden gladly bearing,\nHe bled and died to take away my sin.\n\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art.\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art!"
      },
      {
        number: 4,
        text: "When Christ shall come, with shout of acclamation,\nAnd take me home, what joy shall fill my heart.\nThen I shall bow, in humble adoration,\nAnd then proclaim: 'My God, how great Thou art!'\n\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art.\nThen sings my soul, my Savior God, to Thee,\nHow great Thou art, how great Thou art!"
      }
    ],
    scripture: "Psalm 8:1-9",
    theme: ["Praise", "Creation", "Worship", "Nature"]
  },
  {
    id: 4,
    title: "Holy, Holy, Holy",
    number: "4",
    category: "Trinity",
    author: "Reginald Heber",
    composer: "John B. Dykes",
    year: "1826",
    meter: "11.12.12.10",
    key: "Eb Major",
    lyrics: [
      "Holy, holy, holy! Lord God Almighty!",
      "Early in the morning our song shall rise to Thee;",
      "Holy, holy, holy, merciful and mighty!",
      "God in three Persons, blessed Trinity!"
    ],
    verses: [
      {
        number: 1,
        text: "Holy, holy, holy! Lord God Almighty!\nEarly in the morning our song shall rise to Thee;\nHoly, holy, holy, merciful and mighty!\nGod in three Persons, blessed Trinity!"
      },
      {
        number: 2,
        text: "Holy, holy, holy! All the saints adore Thee,\nCasting down their golden crowns around the glassy sea;\nCherubim and seraphim falling down before Thee,\nWhich wert and art and evermore shalt be."
      },
      {
        number: 3,
        text: "Holy, holy, holy! Though the darkness hide Thee,\nThough the eye of sinful man Thy glory may not see;\nOnly Thou art holy; there is none beside Thee,\nPerfect in power, in love, and purity."
      },
      {
        number: 4,
        text: "Holy, holy, holy! Lord God Almighty!\nAll Thy works shall praise Thy Name, in earth, and sky, and sea;\nHoly, holy, holy; merciful and mighty!\nGod in three Persons, blessed Trinity!"
      }
    ],
    scripture: "Isaiah 6:3, Revelation 4:8",
    theme: ["Trinity", "Holiness", "Worship", "Praise"]
  },
  {
    id: 5,
    title: "The Old Rugged Cross",
    number: "5",
    category: "Cross",
    author: "George Bennard",
    composer: "George Bennard",
    year: "1913",
    meter: "8.6.8.6 with refrain",
    key: "F Major",
    lyrics: [
      "On a hill far away stood an old rugged cross,",
      "The emblem of suffering and shame;",
      "And I love that old cross where the dearest and best",
      "For a world of lost sinners was slain."
    ],
    verses: [
      {
        number: 1,
        text: "On a hill far away stood an old rugged cross,\nThe emblem of suffering and shame;\nAnd I love that old cross where the dearest and best\nFor a world of lost sinners was slain.\n\nSo I'll cherish the old rugged cross,\nTill my trophies at last I lay down;\nI will cling to the old rugged cross,\nAnd exchange it some day for a crown."
      },
      {
        number: 2,
        text: "O that old rugged cross, so despised by the world,\nHas a wondrous attraction for me;\nFor the dear Lamb of God left His glory above\nTo bear it to dark Calvary.\n\nSo I'll cherish the old rugged cross,\nTill my trophies at last I lay down;\nI will cling to the old rugged cross,\nAnd exchange it some day for a crown."
      },
      {
        number: 3,
        text: "In that old rugged cross, stained with blood so divine,\nA wondrous beauty I see,\nFor 'twas on that old cross Jesus suffered and died,\nTo pardon and sanctify me.\n\nSo I'll cherish the old rugged cross,\nTill my trophies at last I lay down;\nI will cling to the old rugged cross,\nAnd exchange it some day for a crown."
      },
      {
        number: 4,
        text: "To the old rugged cross I will ever be true;\nIts shame and reproach gladly bear;\nThen He'll call me some day to my home far away,\nWhere His glory forever I'll share.\n\nSo I'll cherish the old rugged cross,\nTill my trophies at last I lay down;\nI will cling to the old rugged cross,\nAnd exchange it some day for a crown."
      }
    ],
    scripture: "Galatians 6:14",
    theme: ["Cross", "Sacrifice", "Salvation", "Redemption"]
  },
  {
    id: 6,
    title: "Blessed Assurance",
    number: "6",
    category: "Assurance",
    author: "Fanny Crosby",
    composer: "Phoebe Knapp",
    year: "1873",
    meter: "9.10.9.9 with refrain",
    key: "F Major",
    lyrics: [
      "Blessed assurance, Jesus is mine!",
      "O what a foretaste of glory divine!",
      "Heir of salvation, purchase of God,",
      "Born of His Spirit, washed in His blood."
    ],
    verses: [
      {
        number: 1,
        text: "Blessed assurance, Jesus is mine!\nO what a foretaste of glory divine!\nHeir of salvation, purchase of God,\nBorn of His Spirit, washed in His blood.\n\nThis is my story, this is my song,\nPraising my Savior all the day long;\nThis is my story, this is my song,\nPraising my Savior all the day long."
      },
      {
        number: 2,
        text: "Perfect submission, perfect delight,\nVisions of rapture now burst on my sight;\nAngels, descending, bring from above\nEchoes of mercy, whispers of love.\n\nThis is my story, this is my song,\nPraising my Savior all the day long;\nThis is my story, this is my song,\nPraising my Savior all the day long."
      },
      {
        number: 3,
        text: "Perfect submission, all is at rest,\nI in my Savior am happy and blest,\nWatching and waiting, looking above,\nFilled with His goodness, lost in His love.\n\nThis is my story, this is my song,\nPraising my Savior all the day long;\nThis is my story, this is my song,\nPraising my Savior all the day long."
      }
    ],
    scripture: "1 John 5:13",
    theme: ["Assurance", "Salvation", "Joy", "Peace"]
  },
  {
    id: 7,
    title: "Great Is Thy Faithfulness",
    number: "7",
    category: "Faithfulness",
    author: "Thomas Chisholm",
    composer: "William Runyan",
    year: "1923",
    meter: "11.10.11.10 with refrain",
    key: "Bb Major",
    lyrics: [
      "Great is Thy faithfulness, O God my Father,",
      "There is no shadow of turning with Thee;",
      "Thou changest not, Thy compassions, they fail not",
      "As Thou hast been Thou forever wilt be."
    ],
    verses: [
      {
        number: 1,
        text: "Great is Thy faithfulness, O God my Father,\nThere is no shadow of turning with Thee;\nThou changest not, Thy compassions, they fail not\nAs Thou hast been Thou forever wilt be.\n\nGreat is Thy faithfulness!\nGreat is Thy faithfulness!\nMorning by morning new mercies I see;\nAll I have needed Thy hand hath provided—\nGreat is Thy faithfulness, Lord, unto me!"
      },
      {
        number: 2,
        text: "Summer and winter, and springtime and harvest,\nSun, moon and stars in their courses above,\nJoin with all nature in manifold witness\nTo Thy great faithfulness, mercy and love.\n\nGreat is Thy faithfulness!\nGreat is Thy faithfulness!\nMorning by morning new mercies I see;\nAll I have needed Thy hand hath provided—\nGreat is Thy faithfulness, Lord, unto me!"
      },
      {
        number: 3,
        text: "Pardon for sin and a peace that endureth,\nThine own dear presence to cheer and to guide;\nStrength for today and bright hope for tomorrow,\nBlessings all mine, with ten thousand beside!\n\nGreat is Thy faithfulness!\nGreat is Thy faithfulness!\nMorning by morning new mercies I see;\nAll I have needed Thy hand hath provided—\nGreat is Thy faithfulness, Lord, unto me!"
      }
    ],
    scripture: "Lamentations 3:22-23",
    theme: ["Faithfulness", "Mercy", "Provision", "Hope"]
  },
  {
    id: 8,
    title: "What a Friend We Have in Jesus",
    number: "8",
    category: "Friendship",
    author: "Joseph Scriven",
    composer: "Charles Converse",
    year: "1855",
    meter: "8.7.8.7.8.7",
    key: "F Major",
    lyrics: [
      "What a friend we have in Jesus,",
      "All our sins and griefs to bear!",
      "What a privilege to carry",
      "Everything to God in prayer!",
      "O what peace we often forfeit,",
      "O what needless pain we bear,"
    ],
    verses: [
      {
        number: 1,
        text: "What a friend we have in Jesus,\nAll our sins and griefs to bear!\nWhat a privilege to carry\nEverything to God in prayer!\nO what peace we often forfeit,\nO what needless pain we bear,\nAll because we do not carry\nEverything to God in prayer!"
      },
      {
        number: 2,
        text: "Have we trials and temptations?\nIs there trouble anywhere?\nWe should never be discouraged;\nTake it to the Lord in prayer.\nCan we find a friend so faithful\nWho will all our sorrows share?\nJesus knows our every weakness;\nTake it to the Lord in prayer."
      },
      {
        number: 3,
        text: "Are we weak and heavy laden,\nCumbered with a load of care?\nPrecious Savior, still our refuge—\nTake it to the Lord in prayer.\nDo thy friends despise, forsake thee?\nTake it to the Lord in prayer!\nIn His arms He'll take and shield thee;\nThou wilt find a solace there."
      }
    ],
    scripture: "John 15:13-15",
    theme: ["Friendship", "Prayer", "Peace", "Comfort"]
  },
  {
    id: 9,
    title: "Rock of Ages",
    number: "9",
    category: "Salvation",
    author: "Augustus Toplady",
    composer: "Thomas Hastings",
    year: "1776",
    meter: "7.7.7.7.7.7",
    key: "C Major",
    lyrics: [
      "Rock of Ages, cleft for me,",
      "Let me hide myself in Thee;",
      "Let the water and the blood,",
      "From Thy wounded side which flowed,",
      "Be of sin the double cure,",
      "Save from wrath and make me pure."
    ],
    verses: [
      {
        number: 1,
        text: "Rock of Ages, cleft for me,\nLet me hide myself in Thee;\nLet the water and the blood,\nFrom Thy wounded side which flowed,\nBe of sin the double cure,\nSave from wrath and make me pure."
      },
      {
        number: 2,
        text: "Not the labors of my hands\nCan fulfill Thy law's demands;\nCould my zeal no respite know,\nCould my tears forever flow,\nAll for sin could not atone;\nThou must save, and Thou alone."
      },
      {
        number: 3,
        text: "Nothing in my hand I bring,\nSimply to the cross I cling;\nNaked, come to Thee for dress;\nHelpless, look to Thee for grace;\nFoul, I to the fountain fly;\nWash me, Savior, or I die."
      },
      {
        number: 4,
        text: "While I draw this fleeting breath,\nWhen mine eyes shall close in death,\nWhen I rise to worlds unknown,\nAnd behold Thee on Thy throne,\nRock of Ages, cleft for me,\nLet me hide myself in Thee."
      }
    ],
    scripture: "1 Corinthians 10:4",
    theme: ["Salvation", "Grace", "Redemption", "Refuge"]
  },
  {
    id: 10,
    title: "In the Garden",
    number: "10",
    category: "Intimacy",
    author: "C. Austin Miles",
    composer: "C. Austin Miles",
    year: "1912",
    meter: "8.8.8.6 with refrain",
    key: "G Major",
    lyrics: [
      "I come to the garden alone,",
      "While the dew is still on the roses,",
      "And the voice I hear falling on my ear",
      "The Son of God discloses."
    ],
    verses: [
      {
        number: 1,
        text: "I come to the garden alone,\nWhile the dew is still on the roses,\nAnd the voice I hear falling on my ear\nThe Son of God discloses.\n\nAnd He walks with me, and He talks with me,\nAnd He tells me I am His own;\nAnd the joy we share as we tarry there,\nNone other has ever known."
      },
      {
        number: 2,
        text: "He speaks, and the sound of His voice,\nIs so sweet the birds hush their singing,\nAnd the melody that He gave to me\nWithin my heart is ringing.\n\nAnd He walks with me, and He talks with me,\nAnd He tells me I am His own;\nAnd the joy we share as we tarry there,\nNone other has ever known."
      },
      {
        number: 3,
        text: "I'd stay in the garden with Him,\nThough the night around me be falling,\nBut He bids me go; through the voice of woe\nHis voice to me is calling.\n\nAnd He walks with me, and He talks with me,\nAnd He tells me I am His own;\nAnd the joy we share as we tarry there,\nNone other has ever known."
      }
    ],
    scripture: "John 20:11-18",
    theme: ["Intimacy", "Prayer", "Peace", "Relationship"]
  }
];

export const categories = [
  "All",
  "Reformation",
  "Grace",
  "Praise",
  "Trinity",
  "Cross",
  "Assurance",
  "Faithfulness",
  "Friendship",
  "Salvation",
  "Intimacy"
];

export const themes = [
  "Faith",
  "Protection",
  "Reformation",
  "Victory",
  "Grace",
  "Salvation",
  "Redemption",
  "Praise",
  "Creation",
  "Worship",
  "Nature",
  "Trinity",
  "Holiness",
  "Cross",
  "Sacrifice",
  "Assurance",
  "Joy",
  "Peace",
  "Faithfulness",
  "Mercy",
  "Provision",
  "Hope",
  "Friendship",
  "Prayer",
  "Comfort",
  "Intimacy",
  "Relationship"
];
