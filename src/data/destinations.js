// Sample data. The same documents are uploaded to Firestore from the /seed page.
// "wiki" = Wikipedia article title used to fetch a photo. Add an "image" URL to override it.
export const destinations = [
  { id: "hunza-valley", name: "Hunza Valley", region: "Gilgit-Baltistan", category: "Culture", season: "Summer", price: 45000, days: 6, rating: 4.8, slots: 4, wiki: "Hunza_Valley", tone: "linear-gradient(135deg,#2f6f73,#9fc9b0)",
    description: "Apricot orchards, centuries-old forts and views of Rakaposhi and Ultar Sar along the Karakoram Highway.",
    highlights: ["Baltit and Altit Forts", "Attabad Lake", "Passu Cones", "Khunjerab Pass"] },
  { id: "skardu", name: "Skardu", region: "Gilgit-Baltistan", category: "Trekking", season: "Summer", price: 52000, days: 7, rating: 4.7, slots: 5, wiki: "Skardu", tone: "linear-gradient(135deg,#34495e,#a7b8c8)",
    description: "The gateway to K2 and the Karakoram, with high-altitude lakes, plains and a cold desert.",
    highlights: ["Shangrila Resort", "Deosai Plains", "Shigar Fort", "Katpana Desert"] },
  { id: "swat-valley", name: "Swat Valley", region: "Khyber Pakhtunkhwa", category: "Valleys", season: "Spring", price: 30000, days: 4, rating: 4.5, slots: 8, wiki: "Swat_Valley", tone: "linear-gradient(135deg,#3f7d4e,#cfe3a8)",
    description: "Green meadows, clear rivers and the hill towns of Malam Jabba, Kalam and Mahodand Lake.",
    highlights: ["Malam Jabba", "Kalam", "Mahodand Lake", "Swat Museum"] },
  { id: "saif-ul-malook", name: "Lake Saif-ul-Malook", region: "Khyber Pakhtunkhwa", category: "Lakes", season: "Summer", price: 28000, days: 4, rating: 4.6, slots: 6, wiki: "Lake_Saiful_Muluk", tone: "linear-gradient(135deg,#1d6a96,#8fd0e8)",
    description: "An alpine lake in the Kaghan Valley, ringed by snow peaks and legends.",
    highlights: ["Lake Saif-ul-Malook", "Babusar Top", "Lulusar Lake", "Shogran"] },
  { id: "fairy-meadows", name: "Fairy Meadows", region: "Gilgit-Baltistan", category: "Trekking", season: "Summer", price: 38000, days: 5, rating: 4.9, slots: 3, wiki: "Fairy_Meadows_National_Park", tone: "linear-gradient(135deg,#5b7f4a,#e4efc9)",
    description: "A trek-in meadow facing Nanga Parbat, the ninth highest mountain in the world.",
    highlights: ["Nanga Parbat view", "Beyal Camp", "Raikot Bridge jeep ride", "A night under the stars"] },
  { id: "lahore", name: "Lahore", region: "Punjab", category: "Culture", season: "Winter", price: 22000, days: 3, rating: 4.4, slots: 10, wiki: "Badshahi_Mosque", tone: "linear-gradient(135deg,#a8452d,#f0b98a)",
    description: "Mughal-era monuments, the walled city and some of the best food in South Asia.",
    highlights: ["Badshahi Mosque", "Lahore Fort", "Food Street", "Wagah Border ceremony"] },
];
