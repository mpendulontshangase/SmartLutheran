export interface Procedure {
  id: number;
  title: string;
  order: number;
  description: string;
  details: string[];
  category: string;
  duration?: string;
  notes?: string;
}

export const procedures: Procedure[] = [
  {
    id: 1,
    title: "Opening Hymn",
    order: 1,
    description: "The congregation begins worship with a hymn of praise and adoration",
    details: [
      "Choose a hymn that sets the tone for worship",
      "All stand and sing together",
      "Organist leads the congregation",
      "Focus on themes of praise, thanksgiving, or preparation"
    ],
    category: "Worship",
    duration: "3-5 minutes",
    notes: "Consider the liturgical season and sermon theme when selecting"
  },
  {
    id: 2,
    title: "Confession and Absolution",
    order: 2,
    description: "The congregation confesses their sins and receives God's forgiveness",
    details: [
      "Pastor leads the congregation in confession",
      "All kneel or bow heads",
      "Confession of sins against God and neighbor",
      "Pastor pronounces absolution",
      "Response: 'Amen' or 'Thanks be to God'"
    ],
    category: "Liturgy",
    duration: "2-3 minutes",
    notes: "Essential part of Lutheran worship - emphasizes grace and forgiveness"
  },
  {
    id: 3,
    title: "Kyrie",
    order: 3,
    description: "Ancient prayer for mercy and grace",
    details: [
      "Pastor: 'Lord, have mercy'",
      "Congregation: 'Lord, have mercy'",
      "Pastor: 'Christ, have mercy'",
      "Congregation: 'Christ, have mercy'",
      "Pastor: 'Lord, have mercy'",
      "Congregation: 'Lord, have mercy'"
    ],
    category: "Liturgy",
    duration: "1-2 minutes",
    notes: "Can be spoken or sung, often in Greek or Latin"
  },
  {
    id: 4,
    title: "Gloria in Excelsis",
    order: 4,
    description: "Song of praise to the Holy Trinity",
    details: [
      "All stand and sing",
      "Praise to Father, Son, and Holy Spirit",
      "Often sung to traditional melodies",
      "Emphasizes the glory of God"
    ],
    category: "Worship",
    duration: "2-4 minutes",
    notes: "May be omitted during Lent and Advent"
  },
  {
    id: 5,
    title: "Collect of the Day",
    order: 5,
    description: "Prayer that collects the themes of the day",
    details: [
      "Pastor leads the prayer",
      "All stand",
      "Prayer reflects the liturgical season",
      "Ends with 'through Jesus Christ our Lord'",
      "Congregation responds 'Amen'"
    ],
    category: "Prayer",
    duration: "1-2 minutes",
    notes: "Changes weekly based on the church calendar"
  },
  {
    id: 6,
    title: "Scripture Readings",
    order: 6,
    description: "Reading of God's Word from the Bible",
    details: [
      "First Reading: Usually from Old Testament",
      "Psalm: Responsive reading or sung",
      "Second Reading: Usually from Epistles",
      "Gospel Reading: From Matthew, Mark, Luke, or John",
      "Reader announces: 'The Word of the Lord'",
      "Congregation responds: 'Thanks be to God'"
    ],
    category: "Scripture",
    duration: "8-12 minutes",
    notes: "Readings follow the lectionary cycle"
  },
  {
    id: 7,
    title: "Sermon",
    order: 7,
    description: "Proclamation of God's Word and its application",
    details: [
      "Pastor delivers the sermon",
      "All sit and listen attentively",
      "Based on the day's Scripture readings",
      "Explains and applies God's Word",
      "Usually 15-20 minutes in length"
    ],
    category: "Preaching",
    duration: "15-20 minutes",
    notes: "Central focus of Lutheran worship - Word and Sacrament"
  },
  {
    id: 8,
    title: "Hymn of the Day",
    order: 8,
    description: "Hymn that reflects the theme of the day's worship",
    details: [
      "Chosen to complement the sermon theme",
      "All stand and sing",
      "Often a well-known hymn",
      "May be introduced by the pastor"
    ],
    category: "Worship",
    duration: "3-5 minutes",
    notes: "Should reinforce the message of the day"
  },
  {
    id: 9,
    title: "Creed",
    order: 9,
    description: "Confession of faith using the Apostles' or Nicene Creed",
    details: [
      "All stand and recite together",
      "Confession of core Christian beliefs",
      "Apostles' Creed (shorter) or Nicene Creed (longer)",
      "Unites the congregation in common faith"
    ],
    category: "Confession",
    duration: "2-3 minutes",
    notes: "Essential statement of Lutheran beliefs"
  },
  {
    id: 10,
    title: "Prayers of the Church",
    order: 10,
    description: "Intercessory prayers for the church and world",
    details: [
      "Pastor leads the prayers",
      "All stand",
      "Prayers for the church universal",
      "Prayers for the nation and world",
      "Prayers for the sick and suffering",
      "Prayers for the congregation",
      "Congregation responds with 'Hear our prayer'"
    ],
    category: "Prayer",
    duration: "3-5 minutes",
    notes: "May include specific prayer requests from congregation"
  },
  {
    id: 11,
    title: "Offering",
    order: 11,
    description: "Collection of gifts and offerings for God's work",
    details: [
      "Ushers collect offerings",
      "Congregation may sing an offering hymn",
      "Offering plates passed through pews",
      "Gifts brought forward to the altar",
      "Prayer of dedication over the offerings"
    ],
    category: "Offering",
    duration: "3-4 minutes",
    notes: "Expression of gratitude and stewardship"
  },
  {
    id: 12,
    title: "Communion (Eucharist)",
    order: 12,
    description: "Sacrament of the Lord's Supper",
    details: [
      "Pastor prepares the table",
      "Words of Institution spoken",
      "Distribution of bread and wine",
      "All who are baptized may receive",
      "Pastor and assistants distribute elements",
      "Congregation receives in pews or at altar"
    ],
    category: "Sacrament",
    duration: "8-12 minutes",
    notes: "Central sacrament of Lutheran worship - may be weekly or monthly"
  },
  {
    id: 13,
    title: "Closing Hymn",
    order: 13,
    description: "Final hymn of praise and sending forth",
    details: [
      "All stand and sing",
      "Hymn of thanksgiving and commitment",
      "Often upbeat and sending forth theme",
      "Prepares congregation for service in the world"
    ],
    category: "Worship",
    duration: "3-5 minutes",
    notes: "Should inspire and motivate for Christian living"
  },
  {
    id: 14,
    title: "Benediction",
    order: 14,
    description: "Pastor's blessing and sending forth",
    details: [
      "Pastor raises hands in blessing",
      "Aaronic or apostolic benediction",
      "Congregation receives the blessing",
      "Response: 'Amen'",
      "Pastor: 'Go in peace. Serve the Lord'",
      "Congregation: 'Thanks be to God'"
    ],
    category: "Blessing",
    duration: "1-2 minutes",
    notes: "Final blessing before departing - emphasizes God's presence"
  }
];

export const procedureCategories = [
  "All",
  "Worship",
  "Liturgy", 
  "Prayer",
  "Scripture",
  "Preaching",
  "Confession",
  "Offering",
  "Sacrament",
  "Blessing"
];
