export interface Question {
  text: string;
  lat: number;
  lng: number;
  answer: string;
  category: "olympics" | "worldcup" | "stadium" | "club" | "event" | "athlete";
}

export const QUESTIONS: Question[] = [
  // Olympics
  { text: "Where were the 1992 Summer Olympics held?", lat: 41.3641, lng: 2.1527, answer: "Barcelona, Spain", category: "olympics" },
  { text: "Where were the 2008 Summer Olympics held?", lat: 39.9929, lng: 116.3901, answer: "Beijing, China", category: "olympics" },
  { text: "Where were the 2016 Summer Olympics held?", lat: -22.9122, lng: -43.2302, answer: "Rio de Janeiro, Brazil", category: "olympics" },
  { text: "Where were the 2000 Summer Olympics held?", lat: -33.8474, lng: 151.0632, answer: "Sydney, Australia", category: "olympics" },
  { text: "Where were the 1996 Summer Olympics held?", lat: 33.7572, lng: -84.3963, answer: "Atlanta, USA", category: "olympics" },
  { text: "Where were the 2012 Summer Olympics held?", lat: 51.5384, lng: -0.0164, answer: "London, UK", category: "olympics" },
  { text: "Where were the 2020 Summer Olympics held?", lat: 35.6785, lng: 139.7104, answer: "Tokyo, Japan", category: "olympics" },
  { text: "Where were the 1972 Summer Olympics held?", lat: 48.1688, lng: 11.5464, answer: "Munich, Germany", category: "olympics" },
  { text: "Where were the 1936 Summer Olympics held?", lat: 52.5147, lng: 13.2395, answer: "Berlin, Germany", category: "olympics" },
  { text: "Where were the 2004 Summer Olympics held?", lat: 38.0365, lng: 23.7875, answer: "Athens, Greece", category: "olympics" },
  { text: "Where were the 1984 Summer Olympics held?", lat: 34.0194, lng: -118.2843, answer: "Los Angeles, USA", category: "olympics" },
  { text: "Where were the 1988 Summer Olympics held?", lat: 37.5200, lng: 127.0214, answer: "Seoul, South Korea", category: "olympics" },
  { text: "Where will the 2024 Summer Olympics be held?", lat: 48.8244, lng: 2.3852, answer: "Paris, France", category: "olympics" },
  { text: "Where were the 2014 Winter Olympics held?", lat: 43.4019, lng: 39.9540, answer: "Sochi, Russia", category: "olympics" },
  { text: "Where were the 1994 Winter Olympics held?", lat: 61.1153, lng: 10.4653, answer: "Lillehammer, Norway", category: "olympics" },
  { text: "Where were the 2010 Winter Olympics held?", lat: 49.2827, lng: -123.1207, answer: "Vancouver, Canada", category: "olympics" },

  // World Cup
  { text: "Where was the 2022 FIFA World Cup final played?", lat: 25.4117, lng: 51.4903, answer: "Lusail, Qatar", category: "worldcup" },
  { text: "Where was the 2014 FIFA World Cup final played?", lat: -22.9122, lng: -43.2302, answer: "Rio de Janeiro, Brazil", category: "worldcup" },
  { text: "Where was the 2010 FIFA World Cup final played?", lat: -26.2338, lng: 27.9825, answer: "Johannesburg, South Africa", category: "worldcup" },
  { text: "Where was the 2006 FIFA World Cup final played?", lat: 52.5147, lng: 13.2395, answer: "Berlin, Germany", category: "worldcup" },
  { text: "Where was the 2018 FIFA World Cup final played?", lat: 55.7159, lng: 37.5531, answer: "Moscow, Russia", category: "worldcup" },
  { text: "Where was the 1998 FIFA World Cup final played?", lat: 48.9245, lng: 2.3602, answer: "Saint-Denis, France", category: "worldcup" },
  { text: "Where was the 1986 FIFA World Cup final played?", lat: 19.3029, lng: -99.1505, answer: "Mexico City, Mexico", category: "worldcup" },
  { text: "Where was the 1970 FIFA World Cup final played?", lat: 19.3029, lng: -99.1505, answer: "Mexico City, Mexico", category: "worldcup" },
  { text: "Where was the 2002 FIFA World Cup final played?", lat: 35.5704, lng: 139.7140, answer: "Yokohama, Japan", category: "worldcup" },

  // Famous Stadiums
  { text: "Where is the Camp Nou located?", lat: 41.3809, lng: 2.1228, answer: "Barcelona, Spain", category: "stadium" },
  { text: "Where is Wembley Stadium located?", lat: 51.5560, lng: -0.2795, answer: "London, UK", category: "stadium" },
  { text: "Where is the Maracanã located?", lat: -22.9121, lng: -43.2302, answer: "Rio de Janeiro, Brazil", category: "stadium" },
  { text: "Where is the Santiago Bernabéu located?", lat: 40.4531, lng: -3.6883, answer: "Madrid, Spain", category: "stadium" },
  { text: "Where is Old Trafford located?", lat: 53.4631, lng: -2.2913, answer: "Manchester, UK", category: "stadium" },
  { text: "Where is Anfield located?", lat: 53.4308, lng: -2.9608, answer: "Liverpool, UK", category: "stadium" },
  { text: "Where is the Allianz Arena located?", lat: 48.2188, lng: 11.6247, answer: "Munich, Germany", category: "stadium" },
  { text: "Where is San Siro (Giuseppe Meazza) located?", lat: 45.4781, lng: 9.1240, answer: "Milan, Italy", category: "stadium" },
  { text: "Where is the Melbourne Cricket Ground (MCG) located?", lat: -37.8200, lng: 144.9834, answer: "Melbourne, Australia", category: "stadium" },
  { text: "Where is the Azteca Stadium located?", lat: 19.3029, lng: -99.1505, answer: "Mexico City, Mexico", category: "stadium" },
  { text: "Where is Madison Square Garden located?", lat: 40.7505, lng: -73.9934, answer: "New York City, USA", category: "stadium" },
  { text: "Where is the Colosseum (original arena) located?", lat: 41.8902, lng: 12.4922, answer: "Rome, Italy", category: "stadium" },
  { text: "Where is Signal Iduna Park located?", lat: 51.4926, lng: 7.4518, answer: "Dortmund, Germany", category: "stadium" },
  { text: "Where is the Stade Vélodrome located?", lat: 43.2699, lng: 5.3959, answer: "Marseille, France", category: "stadium" },

  // Club locations
  { text: "Where does Erling Haaland's club play?", lat: 53.4831, lng: -2.2004, answer: "Manchester, UK (Man City)", category: "club" },
  { text: "Where does Kylian Mbappé's club play?", lat: 40.4531, lng: -3.6883, answer: "Madrid, Spain (Real Madrid)", category: "club" },
  { text: "Where does Lionel Messi's MLS club play?", lat: 25.9579, lng: -80.2389, answer: "Fort Lauderdale, USA (Inter Miami)", category: "club" },
  { text: "Where do the New York Yankees play?", lat: 40.8296, lng: -73.9262, answer: "Bronx, New York, USA", category: "club" },
  { text: "Where do the LA Lakers play?", lat: 34.0430, lng: -118.2673, answer: "Los Angeles, USA", category: "club" },
  { text: "Where do the Dallas Cowboys play?", lat: 32.7474, lng: -97.0945, answer: "Arlington, Texas, USA", category: "club" },
  { text: "Where does Flamengo play?", lat: -22.9121, lng: -43.2302, answer: "Rio de Janeiro, Brazil", category: "club" },
  { text: "Where does Boca Juniors play?", lat: -34.6353, lng: -58.3651, answer: "Buenos Aires, Argentina", category: "club" },
  { text: "Where do the All Blacks play their home matches?", lat: -41.2728, lng: 174.7060, answer: "Wellington, New Zealand", category: "club" },
  { text: "Where does Al-Nassr FC play?", lat: 24.7100, lng: 46.7252, answer: "Riyadh, Saudi Arabia", category: "club" },

  // Historic sporting events
  { text: "Where was the 'Miracle on Ice' at the 1980 Winter Olympics?", lat: 43.2344, lng: -73.9858, answer: "Lake Placid, USA", category: "event" },
  { text: "Where did Usain Bolt set the 100m world record (9.58s)?", lat: 52.5147, lng: 13.2395, answer: "Berlin, Germany (2009 Worlds)", category: "event" },
  { text: "Where was the 'Rumble in the Jungle' boxing match?", lat: -4.3177, lng: 15.3138, answer: "Kinshasa, Zaire (now DR Congo)", category: "event" },
  { text: "Where did Roger Bannister run the first sub-4-minute mile?", lat: 51.7598, lng: -1.2643, answer: "Oxford, UK", category: "event" },
  { text: "Where was the 'Hand of God' goal scored?", lat: 19.3029, lng: -99.1505, answer: "Mexico City, Mexico (1986 World Cup)", category: "event" },
  { text: "Where was the first modern Olympics held (1896)?", lat: 37.9715, lng: 23.7267, answer: "Athens, Greece", category: "event" },
  { text: "Where did the 'Thrilla in Manila' boxing match take place?", lat: 14.5319, lng: 121.0150, answer: "Manila, Philippines", category: "event" },
  { text: "Where was the first ever FIFA World Cup held (1930)?", lat: -34.8941, lng: -56.1528, answer: "Montevideo, Uruguay", category: "event" },
  { text: "Where did the 'Miracle of Istanbul' Champions League final happen?", lat: 41.0038, lng: 28.9891, answer: "Istanbul, Turkey (2005)", category: "event" },
  { text: "Where was the first Super Bowl played?", lat: 34.0194, lng: -118.2843, answer: "Los Angeles, USA (1967)", category: "event" },
  { text: "Where was the first Cricket World Cup held (1975)?", lat: 51.5289, lng: -0.1723, answer: "London, UK", category: "event" },
  { text: "Where did Jesse Owens win 4 gold medals in 1936?", lat: 52.5147, lng: 13.2395, answer: "Berlin, Germany", category: "event" },

  // Athletes' origins/connections
  { text: "Where was Pelé born?", lat: -23.6613, lng: -46.5322, answer: "Três Corações, Brazil", category: "athlete" },
  { text: "Where was Muhammad Ali born?", lat: 38.2527, lng: -85.7585, answer: "Louisville, Kentucky, USA", category: "athlete" },
  { text: "Where was Cristiano Ronaldo born?", lat: 32.6669, lng: -16.9241, answer: "Funchal, Madeira, Portugal", category: "athlete" },
  { text: "Where was Sachin Tendulkar born?", lat: 19.0760, lng: 72.8777, answer: "Mumbai, India", category: "athlete" },
  { text: "Where was Michael Jordan born?", lat: 34.2257, lng: -77.9447, answer: "Wilmington, North Carolina, USA", category: "athlete" },
  { text: "Where was Roger Federer born?", lat: 47.5596, lng: 7.5886, answer: "Basel, Switzerland", category: "athlete" },
  { text: "Where was Serena Williams born?", lat: 33.9425, lng: -118.2551, answer: "Compton, California, USA", category: "athlete" },
  { text: "Where was Neymar born?", lat: -23.9534, lng: -46.3225, answer: "Mogi das Cruzes, Brazil", category: "athlete" },
  { text: "Where was Wayne Gretzky born?", lat: 43.0563, lng: -80.2590, answer: "Brantford, Ontario, Canada", category: "athlete" },
  { text: "Where was Lionel Messi born?", lat: -32.9468, lng: -60.6393, answer: "Rosario, Argentina", category: "athlete" },
  { text: "Where was LeBron James born?", lat: 41.0814, lng: -81.5190, answer: "Akron, Ohio, USA", category: "athlete" },
  { text: "Where was Zinedine Zidane born?", lat: 43.2965, lng: 5.3698, answer: "Marseille, France", category: "athlete" },
  { text: "Where was Tiger Woods born?", lat: 33.7500, lng: -117.8333, answer: "Cypress, California, USA", category: "athlete" },
  { text: "Where is Mo Farah originally from?", lat: 2.0469, lng: 45.3182, answer: "Mogadishu, Somalia", category: "athlete" },
  { text: "Where was Erling Haaland born?", lat: 53.3811, lng: -1.4701, answer: "Leeds, England", category: "athlete" },
  { text: "Where was Virat Kohli born?", lat: 28.6139, lng: 77.2090, answer: "Delhi, India", category: "athlete" },

  // More events & variety
  { text: "Where is the Augusta National Golf Club?", lat: 33.5031, lng: -82.0226, answer: "Augusta, Georgia, USA", category: "stadium" },
  { text: "Where is the Wimbledon tennis tournament held?", lat: 51.4340, lng: -0.2143, answer: "London, UK", category: "event" },
  { text: "Where is the Monaco Grand Prix held?", lat: 43.7347, lng: 7.4206, answer: "Monte Carlo, Monaco", category: "event" },
  { text: "Where is the Tour de France finish line?", lat: 48.8656, lng: 2.3212, answer: "Champs-Élysées, Paris, France", category: "event" },
  { text: "Where is the Kentucky Derby held?", lat: 38.2020, lng: -85.7700, answer: "Louisville, Kentucky, USA", category: "event" },
  { text: "Where is the Boston Marathon finish line?", lat: 42.3490, lng: -71.0785, answer: "Boston, Massachusetts, USA", category: "event" },
  { text: "Where is Roland Garros (French Open) located?", lat: 48.8469, lng: 2.2525, answer: "Paris, France", category: "stadium" },
  { text: "Where is Lord's Cricket Ground located?", lat: 51.5294, lng: -0.1728, answer: "London, UK", category: "stadium" },
  { text: "Where was the first ever Ryder Cup held (1927)?", lat: 42.3318, lng: -71.3426, answer: "Worcester, Massachusetts, USA", category: "event" },
  { text: "Where is the Daytona International Speedway?", lat: 29.1855, lng: -81.0687, answer: "Daytona Beach, Florida, USA", category: "stadium" },
  { text: "Where is the Indianapolis Motor Speedway?", lat: 39.7953, lng: -86.2353, answer: "Indianapolis, Indiana, USA", category: "stadium" },
  { text: "Where is the San Siro Stadium located?", lat: 45.4781, lng: 9.1240, answer: "Milan, Italy", category: "stadium" },
  { text: "Where is the Fenway Park located?", lat: 42.3467, lng: -71.0972, answer: "Boston, Massachusetts, USA", category: "stadium" },
  { text: "Where did the 'Agüerooo' moment happen?", lat: 53.4831, lng: -2.2004, answer: "Manchester, UK (Etihad Stadium, 2012)", category: "event" },
];
