# Lutheran Hymns Mobile App

A beautiful React Native mobile application featuring a comprehensive collection of Lutheran hymns. This app provides an easy-to-use interface for browsing, searching, and reading sacred hymns without requiring any login or registration.

## Features

### 🎵 Hymn Collection
- **10+ Classic Lutheran Hymns** including:
  - A Mighty Fortress Is Our God (Martin Luther)
  - Amazing Grace (John Newton)
  - How Great Thou Art (Carl Boberg)
  - Holy, Holy, Holy (Reginald Heber)
  - And many more...

### 🔍 Search & Discovery
- **Smart Search**: Search by hymn title, author, or themes
- **Category Filtering**: Browse by categories like Reformation, Grace, Praise, Trinity, etc.
- **Theme Tags**: Each hymn includes relevant themes for better discovery

### 📱 User Experience
- **Beautiful UI**: Modern, clean design with excellent typography
- **Responsive Design**: Optimized for both phones and tablets
- **Favorites**: Mark your favorite hymns for quick access
- **Font Size Control**: Adjustable text size for comfortable reading
- **Share Functionality**: Share hymns with others easily

### 📖 Hymn Details
- **Complete Lyrics**: Full hymn text with all verses
- **Hymn Information**: Author, composer, year, meter, key, and scripture reference
- **Theme Tags**: Quick identification of hymn themes
- **Category Classification**: Organized by theological categories

## Technical Details

### Built With
- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for smooth navigation
- **Expo Vector Icons** for beautiful icons

### Project Structure
```
LutheranHymns/
├── App.tsx                 # Main app component with navigation
├── data/
│   └── hymns.ts           # Hymn data and types
├── src/
│   └── screens/
│       ├── HymnListScreen.tsx    # Hymn list with search/filter
│       └── HymnDetailScreen.tsx  # Individual hymn view
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v20.18.2 or higher)
- npm or yarn
- Expo CLI (optional but recommended)

### Installation

1. **Clone or download the project**
   ```bash
   cd LutheranHymns
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

### Building for Production

#### For iOS (requires macOS)
```bash
expo build:ios
```

#### For Android
```bash
expo build:android
```

## Usage

### Browsing Hymns
1. Open the app to see the complete list of hymns
2. Use the search bar to find specific hymns
3. Filter by category using the category buttons
4. Tap on any hymn to view its full details

### Reading Hymns
1. Tap on a hymn from the list
2. View complete lyrics with all verses
3. Adjust font size using the +/- buttons
4. Add to favorites by tapping the heart icon
5. Share hymns using the share button

### Managing Favorites
- Tap the heart icon on any hymn to add/remove from favorites
- View your favorite count in the hymn list header
- Favorites persist during your session

## Hymn Categories

- **Reformation**: Classic hymns from the Reformation era
- **Grace**: Hymns about God's grace and mercy
- **Praise**: Worship and praise hymns
- **Trinity**: Hymns about the Holy Trinity
- **Cross**: Hymns about Christ's sacrifice
- **Assurance**: Hymns about salvation and assurance
- **Faithfulness**: Hymns about God's faithfulness
- **Friendship**: Hymns about relationship with God
- **Salvation**: Hymns about salvation and redemption
- **Intimacy**: Hymns about personal relationship with God

## Contributing

This is a static app with predefined hymn data. To add more hymns:

1. Edit `data/hymns.ts`
2. Add new hymn objects following the existing structure
3. Include all required fields: id, title, number, category, author, composer, year, meter, key, lyrics, verses, scripture, theme

## License

This project is created for educational and spiritual purposes. The hymn texts are in the public domain, but please respect copyright for any modern arrangements or translations.

## Support

For questions or issues, please check the code comments or create an issue in the project repository.

---

**May this app bless your worship and deepen your faith through the beautiful tradition of Lutheran hymnody.**
