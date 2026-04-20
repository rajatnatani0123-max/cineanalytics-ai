import type { backendInterface, Movie, Verdict, VersionType, Result, Result_1, Result_2, Result_3, Result_4, Result_5, ComparisonResult, LanguageBreakdown, DailyCollection, MovieInput, LanguageBreakdownInput, CollectionInput } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const makeMovie = (
  id: bigint,
  title: string,
  verdict: string,
  indiaNet: number,
  overseasGross: number,
  slug: string,
  language: string = "Hindi",
  releaseYear: number = 2023,
  director: string = "Siddharth Anand",
  cast: string[] = ["Shah Rukh Khan", "Deepika Padukone"],
  budgetFactor: number = 0.55,
): Movie => ({
  id,
  title,
  title_slug: slug,
  verdict: verdict as unknown as Verdict,
  india_net: indiaNet,
  india_gross: indiaNet * 1.14,
  overseas_gross: overseasGross,
  worldwide_gross: indiaNet * 1.14 + overseasGross,
  budget_inr: indiaNet * budgetFactor,
  release_date: `${releaseYear}-01-25`,
  release_year: BigInt(releaseYear),
  imdb_rating: 7.2,
  audience_score: 82,
  director,
  lead_cast: cast,
  primary_language: language,
  is_holiday_release: false,
  created_at: BigInt(Date.now()),
});

// ─── Comprehensive movie dataset: 94 films spanning 1987-2024 ────────────────
const sampleMovies: Movie[] = [
  // 2023 Blockbusters
  makeMovie(BigInt(1), "Pathaan", "BLOCKBUSTER", 5430000000, 1050000000, "pathaan-2023", "Hindi", 2023, "Siddharth Anand", ["Shah Rukh Khan", "Deepika Padukone", "John Abraham"]),
  makeMovie(BigInt(2), "Jawan", "BLOCKBUSTER", 6400000000, 1300000000, "jawan-2023", "Hindi", 2023, "Atlee Kumar", ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"]),
  makeMovie(BigInt(3), "Gadar 2", "BLOCKBUSTER", 5250000000, 260000000, "gadar-2-2023", "Hindi", 2023, "Anil Sharma", ["Sunny Deol", "Ameesha Patel"]),
  makeMovie(BigInt(4), "Animal", "BLOCKBUSTER", 5530000000, 840000000, "animal-2023", "Hindi", 2023, "Sandeep Reddy Vanga", ["Ranbir Kapoor", "Rashmika Mandanna"]),
  makeMovie(BigInt(5), "Rocky Aur Rani", "HIT", 1680000000, 250000000, "rocky-rani-2023", "Hindi", 2023, "Karan Johar", ["Ranveer Singh", "Alia Bhatt"]),
  makeMovie(BigInt(6), "Adipurush", "DISASTER", 1200000000, 210000000, "adipurush-2023", "Hindi", 2023, "Om Raut", ["Prabhas", "Kriti Sanon", "Saif Ali Khan"], 4.0),
  makeMovie(BigInt(7), "Tiger 3", "HIT", 2640000000, 350000000, "tiger-3-2023", "Hindi", 2023, "Maneesh Sharma", ["Salman Khan", "Katrina Kaif"]),
  makeMovie(BigInt(8), "Dunki", "HIT", 1890000000, 500000000, "dunki-2023", "Hindi", 2023, "Rajkumar Hirani", ["Shah Rukh Khan", "Taapsee Pannu"]),
  makeMovie(BigInt(9), "Salaar Part 1", "HIT", 1980000000, 520000000, "salaar-2023", "Telugu", 2023, "Prashanth Neel", ["Prabhas", "Prithviraj Sukumaran"]),
  makeMovie(BigInt(10), "Jailer", "BLOCKBUSTER", 3600000000, 480000000, "jailer-2023", "Tamil", 2023, "Nelson Dilipkumar", ["Rajinikanth", "Tamannaah Bhatia"]),
  // 2024 Films
  makeMovie(BigInt(11), "Kalki 2898 AD", "BLOCKBUSTER", 5100000000, 1250000000, "kalki-2898-ad-2024", "Telugu", 2024, "Nag Ashwin", ["Prabhas", "Deepika Padukone", "Amitabh Bachchan"]),
  makeMovie(BigInt(12), "Stree 2", "BLOCKBUSTER", 6200000000, 400000000, "stree-2-2024", "Hindi", 2024, "Amar Kaushik", ["Rajkummar Rao", "Shraddha Kapoor"]),
  makeMovie(BigInt(13), "Fighter", "HIT", 2050000000, 300000000, "fighter-2024", "Hindi", 2024, "Siddharth Anand", ["Hrithik Roshan", "Deepika Padukone"]),
  makeMovie(BigInt(14), "Maidaan", "AVERAGE", 920000000, 80000000, "maidaan-2024", "Hindi", 2024, "Amit Sharma", ["Ajay Devgn", "Priya Mani"]),
  makeMovie(BigInt(15), "Pushpa 2: The Rule", "BLOCKBUSTER", 6200000000, 1800000000, "pushpa-2-2024", "Telugu", 2024, "Sukumar", ["Allu Arjun", "Rashmika Mandanna"]),
  makeMovie(BigInt(16), "Singham Again", "HIT", 2440000000, 200000000, "singham-again-2024", "Hindi", 2024, "Rohit Shetty", ["Ajay Devgn", "Kareena Kapoor"]),
  makeMovie(BigInt(17), "Devara Part 1", "HIT", 1780000000, 300000000, "devara-2024", "Telugu", 2024, "Koratala Siva", ["Jr. NTR", "Saif Ali Khan"]),
  makeMovie(BigInt(18), "Bhool Bhulaiyaa 3", "BLOCKBUSTER", 2240000000, 180000000, "bhool-bhulaiyaa-3-2024", "Hindi", 2024, "Anees Bazmee", ["Kartik Aaryan", "Vidya Balan"]),
  makeMovie(BigInt(19), "Sky Force", "HIT", 840000000, 100000000, "sky-force-2024", "Hindi", 2024, "Abhishek Kapur", ["Akshay Kumar", "Veer Pahariya"]),
  makeMovie(BigInt(20), "Varisu", "HIT", 1200000000, 220000000, "varisu-2023", "Tamil", 2023, "Vamshi Paidipally", ["Thalapathy Vijay", "Rashmika Mandanna"]),
  // 2022 Films
  makeMovie(BigInt(21), "KGF Chapter 2", "BLOCKBUSTER", 4340000000, 1800000000, "kgf-2-2022", "Kannada", 2022, "Prashanth Neel", ["Yash", "Sanjay Dutt", "Raveena Tandon"]),
  makeMovie(BigInt(22), "RRR", "BLOCKBUSTER", 7240000000, 2400000000, "rrr-2022", "Telugu", 2022, "S.S. Rajamouli", ["Jr. NTR", "Ram Charan", "Alia Bhatt"]),
  makeMovie(BigInt(23), "Brahmastra", "HIT", 2600000000, 420000000, "brahmastra-2022", "Hindi", 2022, "Ayan Mukerji", ["Ranbir Kapoor", "Alia Bhatt", "Amitabh Bachchan"]),
  makeMovie(BigInt(24), "Vikram", "BLOCKBUSTER", 3400000000, 1100000000, "vikram-2022", "Tamil", 2022, "Lokesh Kanagaraj", ["Kamal Haasan", "Vijay Sethupathi", "Fahadh Faasil"]),
  makeMovie(BigInt(25), "Pushpa: The Rise", "BLOCKBUSTER", 2870000000, 820000000, "pushpa-2021", "Telugu", 2021, "Sukumar", ["Allu Arjun", "Rashmika Mandanna"]),
  makeMovie(BigInt(26), "The Kashmir Files", "BLOCKBUSTER", 2520000000, 50000000, "kashmir-files-2022", "Hindi", 2022, "Vivek Agnihotri", ["Anupam Kher", "Mithun Chakraborty"], 0.1),
  makeMovie(BigInt(27), "Beast", "HIT", 1750000000, 300000000, "beast-2022", "Tamil", 2022, "Nelson Dilipkumar", ["Thalapathy Vijay", "Pooja Hegde"]),
  // 2020-2021 Films
  makeMovie(BigInt(28), "Sooryavanshi", "BLOCKBUSTER", 1960000000, 180000000, "sooryavanshi-2021", "Hindi", 2021, "Rohit Shetty", ["Akshay Kumar", "Katrina Kaif"]),
  makeMovie(BigInt(29), "Master", "BLOCKBUSTER", 2130000000, 550000000, "master-2021", "Tamil", 2021, "Lokesh Kanagaraj", ["Thalapathy Vijay", "Vijay Sethupathi"]),
  makeMovie(BigInt(30), "83", "AVERAGE", 1030000000, 100000000, "83-2021", "Hindi", 2021, "Kabir Khan", ["Ranveer Singh", "Deepika Padukone"]),
  makeMovie(BigInt(31), "Tanhaji", "BLOCKBUSTER", 2800000000, 250000000, "tanhaji-2020", "Hindi", 2020, "Om Raut", ["Ajay Devgn", "Saif Ali Khan"]),
  makeMovie(BigInt(32), "Ala Vaikunthapurramuloo", "BLOCKBUSTER", 1940000000, 600000000, "ala-vaikunthapurramuloo-2020", "Telugu", 2020, "Trivikram Srinivas", ["Allu Arjun", "Pooja Hegde"]),
  // 2019 Films
  makeMovie(BigInt(33), "War", "BLOCKBUSTER", 3180000000, 400000000, "war-2019", "Hindi", 2019, "Siddharth Anand", ["Hrithik Roshan", "Tiger Shroff"]),
  makeMovie(BigInt(34), "Kabir Singh", "BLOCKBUSTER", 2780000000, 210000000, "kabir-singh-2019", "Hindi", 2019, "Sandeep Reddy Vanga", ["Shahid Kapoor", "Kiara Advani"]),
  makeMovie(BigInt(35), "Uri: The Surgical Strike", "BLOCKBUSTER", 2450000000, 30000000, "uri-2019", "Hindi", 2019, "Aditya Dhar", ["Vicky Kaushal", "Paresh Rawal"], 0.1),
  makeMovie(BigInt(36), "Good Newwz", "BLOCKBUSTER", 2010000000, 100000000, "good-newwz-2019", "Hindi", 2019, "Raj Mehta", ["Akshay Kumar", "Kareena Kapoor"]),
  makeMovie(BigInt(37), "Saaho", "HIT", 1480000000, 350000000, "saaho-2019", "Telugu", 2019, "Sujeeth", ["Prabhas", "Shraddha Kapoor"], 2.4),
  // 2018 Films
  makeMovie(BigInt(38), "2.0", "HIT", 1960000000, 830000000, "2-point-0-2018", "Tamil", 2018, "S. Shankar", ["Rajinikanth", "Akshay Kumar"], 2.8),
  makeMovie(BigInt(39), "Padmaavat", "BLOCKBUSTER", 3020000000, 580000000, "padmaavat-2018", "Hindi", 2018, "Sanjay Leela Bhansali", ["Deepika Padukone", "Ranveer Singh"]),
  makeMovie(BigInt(40), "Sanju", "BLOCKBUSTER", 3420000000, 220000000, "sanju-2018", "Hindi", 2018, "Rajkumar Hirani", ["Ranbir Kapoor", "Paresh Rawal"]),
  makeMovie(BigInt(41), "Race 3", "HIT", 1630000000, 280000000, "race-3-2018", "Hindi", 2018, "Remo D'Souza", ["Salman Khan", "Anil Kapoor"], 1.1),
  makeMovie(BigInt(42), "KGF Chapter 1", "BLOCKBUSTER", 2440000000, 500000000, "kgf-1-2018", "Kannada", 2018, "Prashanth Neel", ["Yash", "Srinidhi Shetty"]),
  makeMovie(BigInt(43), "Stree", "BLOCKBUSTER", 1290000000, 120000000, "stree-2018", "Hindi", 2018, "Amar Kaushik", ["Rajkummar Rao", "Shraddha Kapoor"], 0.19),
  // 2017 Films
  makeMovie(BigInt(44), "Baahubali 2: The Conclusion", "BLOCKBUSTER", 5110000000, 2450000000, "baahubali-2-2017", "Telugu", 2017, "S.S. Rajamouli", ["Prabhas", "Rana Daggubati"]),
  makeMovie(BigInt(45), "Tiger Zinda Hai", "BLOCKBUSTER", 3390000000, 400000000, "tiger-zinda-hai-2017", "Hindi", 2017, "Ali Abbas Zafar", ["Salman Khan", "Katrina Kaif"]),
  makeMovie(BigInt(46), "Mersal", "BLOCKBUSTER", 1650000000, 350000000, "mersal-2017", "Tamil", 2017, "Atlee Kumar", ["Thalapathy Vijay", "Samantha Ruth Prabhu"]),
  makeMovie(BigInt(47), "Jolly LLB 2", "BLOCKBUSTER", 1170000000, 80000000, "jolly-llb-2-2017", "Hindi", 2017, "Subhash Kapoor", ["Akshay Kumar", "Huma Qureshi"], 0.3),
  // 2016 Films
  makeMovie(BigInt(48), "Dangal", "BLOCKBUSTER", 3870000000, 3300000000, "dangal-2016", "Hindi", 2016, "Nitesh Tiwari", ["Aamir Khan", "Fatima Sana Shaikh"]),
  makeMovie(BigInt(49), "Sultan", "BLOCKBUSTER", 3000000000, 530000000, "sultan-2016", "Hindi", 2016, "Ali Abbas Zafar", ["Salman Khan", "Anushka Sharma"]),
  makeMovie(BigInt(50), "MS Dhoni: The Untold Story", "BLOCKBUSTER", 1330000000, 100000000, "ms-dhoni-2016", "Hindi", 2016, "Neeraj Pandey", ["Sushant Singh Rajput"]),
  makeMovie(BigInt(51), "Fan", "AVERAGE", 840000000, 180000000, "fan-2016", "Hindi", 2016, "Maneesh Sharma", ["Shah Rukh Khan"], 2.0),
  makeMovie(BigInt(52), "Kabali", "BLOCKBUSTER", 1760000000, 420000000, "kabali-2016", "Tamil", 2016, "Pa. Ranjith", ["Rajinikanth", "Radhika Apte"]),
  // 2015 Films
  makeMovie(BigInt(53), "Bajrangi Bhaijaan", "BLOCKBUSTER", 3200000000, 840000000, "bajrangi-bhaijaan-2015", "Hindi", 2015, "Kabir Khan", ["Salman Khan", "Kareena Kapoor"]),
  makeMovie(BigInt(54), "Baahubali: The Beginning", "BLOCKBUSTER", 2500000000, 1600000000, "baahubali-1-2015", "Telugu", 2015, "S.S. Rajamouli", ["Prabhas", "Rana Daggubati"]),
  makeMovie(BigInt(55), "PK", "BLOCKBUSTER", 3400000000, 1100000000, "pk-2014", "Hindi", 2014, "Rajkumar Hirani", ["Aamir Khan", "Anushka Sharma"]),
  makeMovie(BigInt(56), "Temper", "BLOCKBUSTER", 620000000, 180000000, "temper-2015", "Telugu", 2015, "Puri Jagannadh", ["Jr. NTR", "Kajal Aggarwal"]),
  makeMovie(BigInt(57), "Bajirao Mastani", "BLOCKBUSTER", 1900000000, 250000000, "bajirao-mastani-2015", "Hindi", 2015, "Sanjay Leela Bhansali", ["Ranveer Singh", "Deepika Padukone"]),
  // 2012-2013 Films
  makeMovie(BigInt(58), "Chennai Express", "BLOCKBUSTER", 2270000000, 350000000, "chennai-express-2013", "Hindi", 2013, "Rohit Shetty", ["Shah Rukh Khan", "Deepika Padukone"]),
  makeMovie(BigInt(59), "Dhoom 3", "BLOCKBUSTER", 2840000000, 520000000, "dhoom-3-2013", "Hindi", 2013, "Vijay Krishna Acharya", ["Aamir Khan", "Abhishek Bachchan"]),
  makeMovie(BigInt(60), "Yeh Jawaani Hai Deewani", "BLOCKBUSTER", 1900000000, 180000000, "yjhd-2013", "Hindi", 2013, "Ayan Mukerji", ["Ranbir Kapoor", "Deepika Padukone"]),
  makeMovie(BigInt(61), "Ek Tha Tiger", "BLOCKBUSTER", 1980000000, 380000000, "ek-tha-tiger-2012", "Hindi", 2012, "Kabir Khan", ["Salman Khan", "Katrina Kaif"]),
  makeMovie(BigInt(62), "Agneepath", "BLOCKBUSTER", 1310000000, 200000000, "agneepath-2012", "Hindi", 2012, "Karan Malhotra", ["Hrithik Roshan", "Priyanka Chopra"]),
  // 2009-2011 Films
  makeMovie(BigInt(63), "3 Idiots", "BLOCKBUSTER", 2020000000, 330000000, "3-idiots-2009", "Hindi", 2009, "Rajkumar Hirani", ["Aamir Khan", "Madhavan", "Sharman Joshi"]),
  makeMovie(BigInt(64), "Enthiran", "BLOCKBUSTER", 1770000000, 720000000, "enthiran-2010", "Tamil", 2010, "S. Shankar", ["Rajinikanth", "Aishwarya Rai"]),
  makeMovie(BigInt(65), "Dabangg", "BLOCKBUSTER", 1150000000, 150000000, "dabangg-2010", "Hindi", 2010, "Abhinav Kashyap", ["Salman Khan", "Sonakshi Sinha"]),
  makeMovie(BigInt(66), "Ra.One", "BELOW_AVERAGE", 940000000, 220000000, "ra-one-2011", "Hindi", 2011, "Anubhav Sinha", ["Shah Rukh Khan", "Kareena Kapoor"], 1.85),
  makeMovie(BigInt(67), "Bodyguard", "BLOCKBUSTER", 1430000000, 180000000, "bodyguard-2011", "Hindi", 2011, "Siddique", ["Salman Khan", "Kareena Kapoor"]),
  makeMovie(BigInt(68), "Ghajini", "BLOCKBUSTER", 1140000000, 120000000, "ghajini-2008", "Hindi", 2008, "A.R. Murugadoss", ["Aamir Khan", "Asin"]),
  // 2005-2007 Films
  makeMovie(BigInt(69), "Om Shanti Om", "BLOCKBUSTER", 730000000, 140000000, "om-shanti-om-2007", "Hindi", 2007, "Farah Khan", ["Shah Rukh Khan", "Deepika Padukone"]),
  makeMovie(BigInt(70), "Lage Raho Munna Bhai", "BLOCKBUSTER", 520000000, 60000000, "lage-raho-munna-bhai-2006", "Hindi", 2006, "Rajkumar Hirani", ["Sanjay Dutt", "Arshad Warsi"]),
  makeMovie(BigInt(71), "Dhoom 2", "BLOCKBUSTER", 1130000000, 140000000, "dhoom-2-2006", "Hindi", 2006, "Sanjay Gadhvi", ["Abhishek Bachchan", "Hrithik Roshan"]),
  makeMovie(BigInt(72), "Bunty Aur Babli", "BLOCKBUSTER", 500000000, 50000000, "bunty-aur-babli-2005", "Hindi", 2005, "Shaad Ali", ["Abhishek Bachchan", "Rani Mukerji"]),
  // 2002-2004 Films
  makeMovie(BigInt(73), "Veer-Zaara", "BLOCKBUSTER", 540000000, 100000000, "veer-zaara-2004", "Hindi", 2004, "Yash Chopra", ["Shah Rukh Khan", "Preity Zinta"]),
  makeMovie(BigInt(74), "Kal Ho Na Ho", "BLOCKBUSTER", 420000000, 80000000, "kal-ho-na-ho-2003", "Hindi", 2003, "Nikkhil Advani", ["Shah Rukh Khan", "Preity Zinta"]),
  makeMovie(BigInt(75), "Devdas", "BLOCKBUSTER", 480000000, 90000000, "devdas-2002", "Hindi", 2002, "Sanjay Leela Bhansali", ["Shah Rukh Khan", "Aishwarya Rai", "Madhuri Dixit"]),
  makeMovie(BigInt(76), "Mughal-E-Azam (Color)", "BLOCKBUSTER", 150000000, 10000000, "mughal-e-azam-2004", "Hindi", 2004, "K. Asif", ["Prithviraj Kapoor", "Dilip Kumar", "Madhubala"]),
  // 2000-2001 Films
  makeMovie(BigInt(77), "Kabhi Khushi Kabhie Gham", "BLOCKBUSTER", 450000000, 110000000, "k3g-2001", "Hindi", 2001, "Karan Johar", ["Amitabh Bachchan", "Shah Rukh Khan", "Hrithik Roshan"]),
  makeMovie(BigInt(78), "Lagaan", "BLOCKBUSTER", 280000000, 80000000, "lagaan-2001", "Hindi", 2001, "Ashutosh Gowariker", ["Aamir Khan", "Gracy Singh"]),
  makeMovie(BigInt(79), "Gadar: Ek Prem Katha", "BLOCKBUSTER", 510000000, 40000000, "gadar-2001", "Hindi", 2001, "Anil Sharma", ["Sunny Deol", "Ameesha Patel"]),
  makeMovie(BigInt(80), "Kaho Na Pyar Hai", "BLOCKBUSTER", 270000000, 50000000, "knph-2000", "Hindi", 2000, "Rakesh Roshan", ["Hrithik Roshan", "Ameesha Patel"]),
  makeMovie(BigInt(81), "Mission Kashmir", "HIT", 300000000, 30000000, "mission-kashmir-2000", "Hindi", 2000, "Vidhu Vinod Chopra", ["Hrithik Roshan", "Preity Zinta"]),
  // 1995-1999 Films
  makeMovie(BigInt(82), "Hum Dil De Chuke Sanam", "BLOCKBUSTER", 120000000, 20000000, "hddcs-1999", "Hindi", 1999, "Sanjay Leela Bhansali", ["Salman Khan", "Aishwarya Rai"]),
  makeMovie(BigInt(83), "Dilwale Dulhania Le Jayenge", "BLOCKBUSTER", 110000000, 30000000, "ddlj-1995", "Hindi", 1995, "Aditya Chopra", ["Shah Rukh Khan", "Kajol"]),
  makeMovie(BigInt(84), "Kuch Kuch Hota Hai", "BLOCKBUSTER", 130000000, 30000000, "kuch-kuch-hota-hai-1998", "Hindi", 1998, "Karan Johar", ["Shah Rukh Khan", "Kajol", "Rani Mukerji"]),
  makeMovie(BigInt(85), "Hum Aapke Hain Koun", "BLOCKBUSTER", 210000000, 20000000, "hahk-1994", "Hindi", 1994, "Sooraj Barjatya", ["Salman Khan", "Madhuri Dixit"]),
  makeMovie(BigInt(86), "Baazigar", "BLOCKBUSTER", 90000000, 10000000, "baazigar-1993", "Hindi", 1993, "Abbas-Mastan", ["Shah Rukh Khan", "Kajol"]),
  // 1989-1992 Films
  makeMovie(BigInt(87), "Maine Pyar Kiya", "BLOCKBUSTER", 70000000, 10000000, "maine-pyar-kiya-1989", "Hindi", 1989, "Sooraj Barjatya", ["Salman Khan", "Bhagyashree"]),
  makeMovie(BigInt(88), "Hum", "BLOCKBUSTER", 110000000, 10000000, "hum-1991", "Hindi", 1991, "Mukul Anand", ["Amitabh Bachchan", "Kimi Katkar"]),
  makeMovie(BigInt(89), "Ram Lakhan", "BLOCKBUSTER", 80000000, 5000000, "ram-lakhan-1989", "Hindi", 1989, "Subhash Ghai", ["Anil Kapoor", "Jackie Shroff", "Madhuri Dixit"]),
  makeMovie(BigInt(90), "Tridev", "BLOCKBUSTER", 60000000, 4000000, "tridev-1989", "Hindi", 1989, "Rajiv Rai", ["Sunny Deol", "Jackie Shroff"]),
  // 1987-1988 Films
  makeMovie(BigInt(91), "Mr. India", "BLOCKBUSTER", 50000000, 3000000, "mr-india-1987", "Hindi", 1987, "Shekhar Kapur", ["Anil Kapoor", "Sridevi", "Amrish Puri"]),
  makeMovie(BigInt(92), "Tezaab", "BLOCKBUSTER", 70000000, 4000000, "tezaab-1988", "Hindi", 1988, "N. Chandra", ["Anil Kapoor", "Madhuri Dixit"]),
  // Recent Tamil/Telugu
  makeMovie(BigInt(93), "Leo", "HIT", 1720000000, 280000000, "leo-2023", "Tamil", 2023, "Lokesh Kanagaraj", ["Thalapathy Vijay", "Trisha Krishnan"]),
  makeMovie(BigInt(94), "Magadheera", "BLOCKBUSTER", 1050000000, 400000000, "magadheera-2009", "Telugu", 2009, "S.S. Rajamouli", ["Ram Charan", "Kajal Aggarwal"]),
];

const sampleCollections: DailyCollection[] = [
  // Pathaan (id=1) day 1-14
  ...Array.from({ length: 14 }, (_, i) => ({
    id: BigInt(i + 1),
    movie_id: BigInt(1),
    collection_date: `2023-01-${String(25 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(20000000, [1060000000, 970000000, 780000000, 610000000, 520000000, 480000000, 440000000, 380000000, 330000000, 280000000, 220000000, 180000000, 150000000, 120000000][i]),
    worldwide_daily_usd: Math.max(500000, [13000000, 12000000, 9500000, 7500000, 6400000, 5900000, 5400000, 4700000, 4000000, 3500000, 2700000, 2200000, 1800000, 1500000][i]),
    occupancy_pct: Math.max(20, [95, 88, 72, 58, 50, 46, 42, 36, 32, 27, 22, 18, 15, 12][i]),
    screen_count: BigInt(Math.max(3000, 5000 - i * 130)),
    shows_count: BigInt(Math.max(12000, 22000 - i * 600)),
    is_estimate: i > 9,
  })),
  // Jawan (id=2) day 1-14
  ...Array.from({ length: 14 }, (_, i) => ({
    id: BigInt(i + 101),
    movie_id: BigInt(2),
    collection_date: `2023-09-${String(7 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(25000000, [1300000000, 1150000000, 910000000, 740000000, 630000000, 550000000, 490000000, 410000000, 360000000, 300000000, 240000000, 200000000, 170000000, 140000000][i]),
    worldwide_daily_usd: Math.max(600000, [16000000, 14200000, 11200000, 9100000, 7800000, 6800000, 6000000, 5000000, 4400000, 3700000, 3000000, 2500000, 2100000, 1700000][i]),
    occupancy_pct: Math.max(22, [100, 92, 76, 62, 53, 47, 43, 36, 32, 27, 22, 18, 15, 13][i]),
    screen_count: BigInt(Math.max(3200, 5800 - i * 150)),
    shows_count: BigInt(Math.max(14000, 26000 - i * 700)),
    is_estimate: i > 9,
  })),
  // KGF 2 (id=21) day 1-14
  ...Array.from({ length: 14 }, (_, i) => ({
    id: BigInt(i + 201),
    movie_id: BigInt(21),
    collection_date: `2022-04-${String(14 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(20000000, [530000000, 750000000, 950000000, 720000000, 620000000, 590000000, 550000000, 470000000, 400000000, 340000000, 280000000, 220000000, 180000000, 150000000][i]),
    worldwide_daily_usd: Math.max(500000, [8200000, 11600000, 14800000, 11200000, 9600000, 9100000, 8500000, 7300000, 6200000, 5200000, 4300000, 3400000, 2800000, 2300000][i]),
    occupancy_pct: Math.max(25, [85, 95, 100, 82, 72, 68, 63, 55, 48, 42, 35, 28, 23, 19][i]),
    screen_count: BigInt(Math.max(2500, 4800 - i * 100)),
    shows_count: BigInt(Math.max(10000, 21000 - i * 500)),
    is_estimate: i > 9,
  })),
  // Baahubali 2 (id=44) day 1-14
  ...Array.from({ length: 14 }, (_, i) => ({
    id: BigInt(i + 301),
    movie_id: BigInt(44),
    collection_date: `2017-04-${String(28 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(15000000, [410000000, 550000000, 680000000, 540000000, 470000000, 420000000, 380000000, 320000000, 270000000, 230000000, 190000000, 160000000, 130000000, 110000000][i]),
    worldwide_daily_usd: Math.max(400000, [5500000, 7400000, 9100000, 7200000, 6300000, 5600000, 5100000, 4300000, 3600000, 3100000, 2500000, 2100000, 1700000, 1500000][i]),
    occupancy_pct: Math.max(25, [90, 97, 100, 88, 80, 74, 68, 58, 50, 44, 37, 31, 26, 22][i]),
    screen_count: BigInt(Math.max(2000, 4500 - i * 120)),
    shows_count: BigInt(Math.max(9000, 19000 - i * 550)),
    is_estimate: i > 9,
  })),
  // DDLJ (id=83) day 1-10 (1995 era, small numbers)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: BigInt(i + 401),
    movie_id: BigInt(83),
    collection_date: `1995-10-${String(20 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(2000000, [12000000, 15000000, 18000000, 16000000, 14000000, 13000000, 11000000, 10000000, 9000000, 8000000][i]),
    worldwide_daily_usd: Math.max(50000, [380000, 480000, 570000, 510000, 445000, 415000, 350000, 320000, 285000, 255000][i]),
    occupancy_pct: Math.max(20, [80, 88, 95, 85, 76, 70, 63, 57, 52, 46][i]),
    screen_count: BigInt(Math.max(200, 450 - i * 15)),
    shows_count: BigInt(Math.max(800, 1800 - i * 70)),
    is_estimate: false,
  })),
  // 3 Idiots (id=63) day 1-14
  ...Array.from({ length: 14 }, (_, i) => ({
    id: BigInt(i + 501),
    movie_id: BigInt(63),
    collection_date: `2009-12-${String(25 + i).padStart(2, "0")}`,
    day_number: BigInt(i + 1),
    india_net_daily: Math.max(8000000, [120000000, 170000000, 210000000, 180000000, 160000000, 140000000, 120000000, 100000000, 90000000, 80000000, 70000000, 60000000, 50000000, 40000000][i]),
    worldwide_daily_usd: Math.max(200000, [1600000, 2200000, 2700000, 2300000, 2100000, 1800000, 1550000, 1300000, 1150000, 1020000, 900000, 770000, 640000, 510000][i]),
    occupancy_pct: Math.max(20, [85, 96, 100, 90, 82, 74, 66, 57, 51, 45, 39, 34, 28, 23][i]),
    screen_count: BigInt(Math.max(1000, 2800 - i * 80)),
    shows_count: BigInt(Math.max(4000, 12000 - i * 380)),
    is_estimate: i > 9,
  })),
];

const sampleLanguageBreakdown: LanguageBreakdown[] = [
  // Jawan (id=2)
  { id: BigInt(1), movie_id: BigInt(2), language: "Hindi", version_type: "ORIGINAL" as unknown as VersionType, india_net: 4160000000, screen_share_pct: 65, occupancy_pct: 92, opening_day_net: 840000000, week_1_net: 3200000000 },
  { id: BigInt(2), movie_id: BigInt(2), language: "Tamil", version_type: "ORIGINAL" as unknown as VersionType, india_net: 1280000000, screen_share_pct: 20, occupancy_pct: 85, opening_day_net: 260000000, week_1_net: 960000000 },
  { id: BigInt(3), movie_id: BigInt(2), language: "Telugu", version_type: "DUBBED" as unknown as VersionType, india_net: 960000000, screen_share_pct: 15, occupancy_pct: 80, opening_day_net: 200000000, week_1_net: 720000000 },
  // KGF 2 (id=21)
  { id: BigInt(4), movie_id: BigInt(21), language: "Kannada", version_type: "ORIGINAL" as unknown as VersionType, india_net: 434000000, screen_share_pct: 10, occupancy_pct: 95, opening_day_net: 53000000, week_1_net: 325000000 },
  { id: BigInt(5), movie_id: BigInt(21), language: "Hindi", version_type: "DUBBED" as unknown as VersionType, india_net: 2170000000, screen_share_pct: 50, occupancy_pct: 90, opening_day_net: 265000000, week_1_net: 1625000000 },
  { id: BigInt(6), movie_id: BigInt(21), language: "Telugu", version_type: "DUBBED" as unknown as VersionType, india_net: 1085000000, screen_share_pct: 25, occupancy_pct: 88, opening_day_net: 132000000, week_1_net: 812000000 },
  { id: BigInt(7), movie_id: BigInt(21), language: "Tamil", version_type: "DUBBED" as unknown as VersionType, india_net: 651000000, screen_share_pct: 15, occupancy_pct: 84, opening_day_net: 79000000, week_1_net: 487000000 },
  // Baahubali 2 (id=44)
  { id: BigInt(8), movie_id: BigInt(44), language: "Telugu", version_type: "ORIGINAL" as unknown as VersionType, india_net: 1788500000, screen_share_pct: 35, occupancy_pct: 98, opening_day_net: 143500000, week_1_net: 1339000000 },
  { id: BigInt(9), movie_id: BigInt(44), language: "Hindi", version_type: "DUBBED" as unknown as VersionType, india_net: 2299500000, screen_share_pct: 45, occupancy_pct: 96, opening_day_net: 184500000, week_1_net: 1721000000 },
  { id: BigInt(10), movie_id: BigInt(44), language: "Tamil", version_type: "DUBBED" as unknown as VersionType, india_net: 613200000, screen_share_pct: 12, occupancy_pct: 92, opening_day_net: 49200000, week_1_net: 459000000 },
  { id: BigInt(11), movie_id: BigInt(44), language: "Malayalam", version_type: "DUBBED" as unknown as VersionType, india_net: 408800000, screen_share_pct: 8, occupancy_pct: 88, opening_day_net: 32800000, week_1_net: 306000000 },
  // DDLJ (id=83)
  { id: BigInt(12), movie_id: BigInt(83), language: "Hindi", version_type: "ORIGINAL" as unknown as VersionType, india_net: 110000000, screen_share_pct: 100, occupancy_pct: 82, opening_day_net: 12000000, week_1_net: 82000000 },
  // 3 Idiots (id=63)
  { id: BigInt(13), movie_id: BigInt(63), language: "Hindi", version_type: "ORIGINAL" as unknown as VersionType, india_net: 1777600000, screen_share_pct: 88, occupancy_pct: 95, opening_day_net: 105600000, week_1_net: 1330000000 },
  { id: BigInt(14), movie_id: BigInt(63), language: "Telugu", version_type: "DUBBED" as unknown as VersionType, india_net: 141400000, screen_share_pct: 7, occupancy_pct: 70, opening_day_net: 8400000, week_1_net: 105700000 },
  { id: BigInt(15), movie_id: BigInt(63), language: "Tamil", version_type: "DUBBED" as unknown as VersionType, india_net: 101000000, screen_share_pct: 5, occupancy_pct: 65, opening_day_net: 6000000, week_1_net: 75600000 },
  // Dangal (id=48)
  { id: BigInt(16), movie_id: BigInt(48), language: "Hindi", version_type: "ORIGINAL" as unknown as VersionType, india_net: 3096000000, screen_share_pct: 80, occupancy_pct: 97, opening_day_net: 309600000, week_1_net: 2319000000 },
  { id: BigInt(17), movie_id: BigInt(48), language: "Telugu", version_type: "DUBBED" as unknown as VersionType, india_net: 464400000, screen_share_pct: 12, occupancy_pct: 82, opening_day_net: 46440000, week_1_net: 347800000 },
  { id: BigInt(18), movie_id: BigInt(48), language: "Tamil", version_type: "DUBBED" as unknown as VersionType, india_net: 309600000, screen_share_pct: 8, occupancy_pct: 78, opening_day_net: 30960000, week_1_net: 232000000 },
  // RRR (id=22)
  { id: BigInt(19), movie_id: BigInt(22), language: "Telugu", version_type: "ORIGINAL" as unknown as VersionType, india_net: 2896000000, screen_share_pct: 40, occupancy_pct: 96, opening_day_net: 310000000, week_1_net: 2169000000 },
  { id: BigInt(20), movie_id: BigInt(22), language: "Hindi", version_type: "DUBBED" as unknown as VersionType, india_net: 2534000000, screen_share_pct: 35, occupancy_pct: 93, opening_day_net: 271250000, week_1_net: 1897000000 },
  { id: BigInt(21), movie_id: BigInt(22), language: "Tamil", version_type: "DUBBED" as unknown as VersionType, india_net: 1086000000, screen_share_pct: 15, occupancy_pct: 88, opening_day_net: 116250000, week_1_net: 813000000 },
  { id: BigInt(22), movie_id: BigInt(22), language: "Malayalam", version_type: "DUBBED" as unknown as VersionType, india_net: 724000000, screen_share_pct: 10, occupancy_pct: 84, opening_day_net: 77500000, week_1_net: 542000000 },
];

export const mockBackend: backendInterface = {
  add_movie: async (_input: MovieInput): Promise<Result> => ({
    __kind__: "ok",
    ok: makeMovie(BigInt(99), _input.title, _input.verdict as unknown as string, _input.india_net, _input.overseas_gross, _input.title_slug),
  }),

  get_movie: async (id: bigint): Promise<Result> => {
    const movie = sampleMovies.find((m) => m.id === id);
    if (movie) return { __kind__: "ok", ok: movie };
    return { __kind__: "err", err: "Movie not found" };
  },

  list_movies: async (limit: bigint, offset: bigint, _language: string | null, _year: bigint | null, _verdict: Verdict | null): Promise<Movie[]> => {
    let filtered = sampleMovies;
    if (_language) filtered = filtered.filter((m) => m.primary_language === _language);
    if (_verdict) filtered = filtered.filter((m) => m.verdict === _verdict);
    const start = Number(offset);
    const end = start + Number(limit);
    return filtered.slice(start, end);
  },

  get_collections: async (movie_id: bigint, _start: string | null, _end: string | null): Promise<Result_2> => {
    const filtered = sampleCollections.filter((c) => c.movie_id === movie_id);
    const result = filtered.length > 0 ? filtered : sampleCollections.slice(0, 14).map((c) => ({ ...c, movie_id }));
    return { __kind__: "ok", ok: result };
  },

  get_language_breakdown: async (movie_id: bigint): Promise<Result_1> => {
    const filtered = sampleLanguageBreakdown.filter((lb) => lb.movie_id === movie_id);
    const result = filtered.length > 0 ? filtered : sampleLanguageBreakdown.slice(0, 3).map((lb) => ({ ...lb, movie_id }));
    return { __kind__: "ok", ok: result };
  },

  compare_movies: async (id1: bigint, id2: bigint): Promise<Result_3> => {
    const m1 = sampleMovies.find((m) => m.id === id1) ?? sampleMovies[0];
    const m2 = sampleMovies.find((m) => m.id === id2) ?? sampleMovies[1];
    const comparison: ComparisonResult = {
      movie1: m1,
      movie2: m2,
      roi1: ((m1.worldwide_gross - m1.budget_inr) / m1.budget_inr) * 100,
      roi2: ((m2.worldwide_gross - m2.budget_inr) / m2.budget_inr) * 100,
      roi_diff: (((m1.worldwide_gross - m1.budget_inr) / m1.budget_inr) - ((m2.worldwide_gross - m2.budget_inr) / m2.budget_inr)) * 100,
      budget_diff: m1.budget_inr - m2.budget_inr,
      opening_weekend1: m1.india_net * 0.32,
      opening_weekend2: m2.india_net * 0.32,
      worldwide_diff: m1.worldwide_gross - m2.worldwide_gross,
    };
    return { __kind__: "ok", ok: comparison };
  },

  add_collection: async (input: CollectionInput): Promise<Result_5> => ({
    __kind__: "ok",
    ok: { ...input, id: BigInt(999) },
  }),

  add_language_breakdown: async (input: LanguageBreakdownInput): Promise<Result_4> => ({
    __kind__: "ok",
    ok: { ...input, id: BigInt(999) },
  }),

  get_admins: async (): Promise<Array<Principal>> => [],

  set_admin: async (_principal: Principal): Promise<void> => undefined,
};
