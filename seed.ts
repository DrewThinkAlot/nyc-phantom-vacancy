
import { createClient } from '@supabase/supabase-js';

// Generated at 2025-12-31T23:48:01.569Z
// Total Records: 2468
// Double Distress (Score > 50): 0

const records = [
  {
    "bbl": "1-01206-0001",
    "address": "70 West 93rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0122",
    "address": "555 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0044",
    "address": "504 East 79th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0030",
    "address": "532 East 79th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0032",
    "address": "524 East 79th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0036",
    "address": "516 East 79th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0010",
    "address": "511 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0015",
    "address": "519 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0009",
    "address": "503 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0019",
    "address": "527 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01490-0023",
    "address": "535 East 78th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00016-7512",
    "address": "102 N END AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02856-0053",
    "address": "1325 Jerome Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01814-0023",
    "address": "510 Gates Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03330-0068",
    "address": "3100 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007210001",
    "address": "4217 1 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01910-7501",
    "address": "9410 59 AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-0910-7501",
    "address": "5710 Junction Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01911-7501",
    "address": "94-31 59 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-01912-7501",
    "address": "94-31 60 Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-01913-7501",
    "address": "94-30 60 Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-04837-7502",
    "address": "345 Lenox Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4019020010",
    "address": "94-25 57th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-01178-0075",
    "address": "505 Lincoln Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4018330215",
    "address": "129-02 Northern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011780083",
    "address": "493 Lincoln Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-01396-0001",
    "address": "285 Schenectady Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-09260-0018",
    "address": "85-28 118th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027690080",
    "address": "1321 Oak Point Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4162290041",
    "address": "131 Beach 119th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011560080",
    "address": "545 Prospect Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4041110088",
    "address": "14-47 143rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018717503",
    "address": "814 AMSTERDAM AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011637501",
    "address": "552 Prospect Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066437501",
    "address": "1725-1739 Stillwell Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029430002",
    "address": "1150 Metropolitan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022697501",
    "address": "58 GERRY STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01607-7502",
    "address": "1212 Fifth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07274-0060",
    "address": "2915 West 5th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00616-0001",
    "address": "31 Jane Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01427-0038",
    "address": "210 East 73rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00030-7503",
    "address": "5-33 48th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01559-0005",
    "address": "416 East 80th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01124-7501",
    "address": "40 West 72 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02093-0001",
    "address": "61-15 - 61-35 98th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00801-0008",
    "address": "159 West 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00278-7502",
    "address": "233 Pacific Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00790-0032",
    "address": "101 West 14th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01180-7503",
    "address": "805 Washington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06739-0047",
    "address": "1704 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02816-0001",
    "address": "1294 Grant Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01859-0010",
    "address": "7 Albany Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01385-7502",
    "address": "33 East 70th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08273-7501",
    "address": "10801 Seaview Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04423-7501",
    "address": "1019 Van Siclen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02893-0042",
    "address": "65 Maspeth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00578-0071",
    "address": "111 Varick Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01381-7502",
    "address": "45 East 66th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01885-0029",
    "address": "1080 Amsterdam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00785-0029",
    "address": "213 West 35th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02180-0057",
    "address": "45 Overlook Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01059-0061",
    "address": "209 Lincoln Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00803-0007",
    "address": "153 West 27th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00802-0022",
    "address": "127 West 26th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00718-7502",
    "address": "180 10th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3012110039",
    "address": "1354 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01397-0069",
    "address": "575 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3060997502",
    "address": "60 92nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00775-0023",
    "address": "45-10 19th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03217-0031",
    "address": "86 - 86 West 183rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03164-0037",
    "address": "2350 Creston Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032630058",
    "address": "130 Van Cortlandt Ave West",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1008360043",
    "address": "366 Fifth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012920048",
    "address": "32 East 57th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4003760001",
    "address": "34-01 38th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021370058",
    "address": "46 Fort Washington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4079140055",
    "address": "220-5 Hillside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01351-0032",
    "address": "340 East 59th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3063480006",
    "address": "2200 85th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02142-0130",
    "address": "629 West 173rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03149-0111",
    "address": "2085 Valentine Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4034100190",
    "address": "18-13 Flushing Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066230007",
    "address": "168 Avenue P",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02657-0001",
    "address": "252 Norman Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01263-0043",
    "address": "6 W48th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067837502",
    "address": "2131 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03649-0001",
    "address": "955 Evergreen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3031670026",
    "address": "1182 Flushing Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3062517501",
    "address": "2080 77 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3027777502",
    "address": "294 Graham Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022967501",
    "address": "103 N 10 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033480071",
    "address": "3315 HULL AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050570014",
    "address": "620 Parkside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03123-0037",
    "address": "210 Cook Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030140014",
    "address": "1087 Flushing Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008270012",
    "address": "5714 1 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3036980023",
    "address": "98 Hinsdale Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054080066",
    "address": "905 Mcdonald Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012530064",
    "address": "311 West 95 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018867507",
    "address": "744 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017470054",
    "address": "869 Myrtle Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0082",
    "address": "5818 99th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0001",
    "address": "5821 JUNCTION BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4004710725",
    "address": "13-06 38th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3019840078",
    "address": "65-67 Putnam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03160-0024",
    "address": "2065 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00430-0001",
    "address": "40 First Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00432-0001",
    "address": "66 First Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01744-0001",
    "address": "700 ESPLANADE GDNS PLAZA",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01197-7501",
    "address": "20 West 84th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02046-0024",
    "address": "192 BRADHURST AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02046-0043",
    "address": "200 BRADHURST AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01811-0019",
    "address": "510 QUINCY STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00716-7506",
    "address": "425 W 18th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011990061",
    "address": "76 West 86th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011990061;1011990001",
    "address": "76 w 86",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013670010",
    "address": "417 East 55th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3015797501",
    "address": "869 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033240023",
    "address": "55 W Mosholu Pkwy N",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020320010",
    "address": "235 W 146th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03672-0020",
    "address": "2692 Fulton St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00701-0001",
    "address": "541 West 29th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02001-0120",
    "address": "640 West 134th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01456-0035",
    "address": "420 East 62nd street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00250-0001",
    "address": "220 South St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01704-0001",
    "address": "401 East 110th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00693-0014",
    "address": "531-539 West 21st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01072-0010",
    "address": "543 West 43rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01092-0007",
    "address": "645 West 44th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01456-0046",
    "address": "400-402 East 62nd street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4020840101",
    "address": "96-05 Queens Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008940071",
    "address": "130 East 39th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09131-0045",
    "address": "78-02 Liberty Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02246-0043",
    "address": "268 Dyckman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02246-0028",
    "address": "290 Dyckman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01034-0048",
    "address": "332 West 44th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03721-0001",
    "address": "225 Pennsylvania Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00692-0041",
    "address": "510-520 West 21st",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-01873-0001",
    "address": "45 Clinton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2052820026",
    "address": "2325 Hollers Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02790-7504",
    "address": "774 Grand St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2023540001",
    "address": "595 Gerard Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3045930110",
    "address": "25 Remsen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3026790046",
    "address": "848 Lorimer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1017390022",
    "address": "12 West 142nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4038040164",
    "address": "79-40 Cooper Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4026880017",
    "address": "59-26 55 Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-04001-0001",
    "address": "2850 HYLAN BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-04000-0039",
    "address": "262 Malden Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-04002-0001",
    "address": "38 Primrose Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018230058",
    "address": "124 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05186-0024",
    "address": "140-40 Beech Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004720012",
    "address": "403 Broome Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004720019",
    "address": "241 Centre Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004720004",
    "address": "179 Lafayette Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004720015",
    "address": "253 Centre St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008610052",
    "address": "34 West 32nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2031230044",
    "address": "2088 Mohegan Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021740166",
    "address": "40 Arden St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007380015",
    "address": "335 West 14th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014017501",
    "address": "165 East 66th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01772-0001",
    "address": "101 East 123rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1017260044",
    "address": "13 W 128th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02349-0003",
    "address": "255 Exterior Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024587501",
    "address": "707 Concourse Village West",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037510001",
    "address": "1755 Watson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012860001",
    "address": "631 5th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03646-0067",
    "address": "955 Bronx River Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4050027501",
    "address": "139-76",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3019250042",
    "address": "950 KENT AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037387501",
    "address": "1144 Evergreen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01217-0006",
    "address": "161 W. 86th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018250051",
    "address": "132 West 116 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01837-0021",
    "address": "10 W 102nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039100115",
    "address": "1575 Bronx River Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00848-0008",
    "address": "9-11 East 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01512-0030",
    "address": "165",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5-01208-0010",
    "address": "3131 Richmond Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02864-0035",
    "address": "1376 Cromwell Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02984-0010",
    "address": "1810 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04367-0001",
    "address": "486 Stanley Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00967-0024",
    "address": "338 3rd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04257-0008",
    "address": "1980 White Plains Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03709-0005",
    "address": "1425 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01399-0100",
    "address": "1151 East New York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01122-0032; 3-01122-0028",
    "address": "892-900 Atlantic Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02135-7504",
    "address": "40 South 9th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01519-0032",
    "address": "173 East 90th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00078-7504",
    "address": "9-15 Dutch St",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03653-0001",
    "address": "1560 Bruckner Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4025730124",
    "address": "55-30 58 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01600-7502",
    "address": "24 West 117th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1013987502",
    "address": "139 East 63rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015130005",
    "address": "103 East 84th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015080020",
    "address": "151 East 79th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014080071",
    "address": "791 Park Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008270068",
    "address": "38 West 26th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032630001",
    "address": "3804 Bailey Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057150184",
    "address": "3190 Riverdale Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032710128",
    "address": "213 W 238 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032500102",
    "address": "115-117 West 197 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1001717503",
    "address": "101 Leonard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00798-7507",
    "address": "124 West 23rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008440019",
    "address": "33 Union Square West",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002310036",
    "address": "449 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00502-0025",
    "address": "430 West Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01299-0048",
    "address": "132 E 45th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "101366-0001",
    "address": "405 East 54th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008300016",
    "address": "37 West 28th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029090106",
    "address": "340 Morgan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029140016",
    "address": "1075 Metropolitan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029940090",
    "address": "1177 Flushing Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02583-0001",
    "address": "333 North Henry Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4012110001",
    "address": "56-08 37th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008280017",
    "address": "25 West 26th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025850026",
    "address": "840 East 134th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00243-0013",
    "address": "4337 33rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2031540065",
    "address": "2526 Valentine Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00158-7501",
    "address": "474 Fulton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067810023",
    "address": "1624 East 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3079320266",
    "address": "5701 FOSTER AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00822-0054",
    "address": "22 West 21st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00090-7504",
    "address": "25 Park Row",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010830010",
    "address": "539 WEST 54 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054577501",
    "address": "886 DAHILL ROAD",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022357513",
    "address": "5 Middleton St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06779-0053",
    "address": "1602 Kings Hwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05553-0040; 3-05553-0038",
    "address": "6502 18th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02876-0194",
    "address": "1647-55 Macombs Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02861-0021",
    "address": "1694 Davidson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2045970021",
    "address": "3230 Cruger Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0050",
    "address": "5705 JUNCTION BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-03862-0001",
    "address": "672 Powell St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-00238-0035",
    "address": "10 CLINTON ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00034-7501",
    "address": "5-49 Borden Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00040-7501",
    "address": "10-50 Jackson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00623-7501",
    "address": "295 West 11th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03154-0040",
    "address": "2527 Valentine Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033420001",
    "address": "3162 Bainbridge Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02457-0040",
    "address": "1266-68 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00860-0022",
    "address": "121 Madison Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04340-0001",
    "address": "2260 Bronx Park East",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2043450005",
    "address": "2206 Holland Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04999-0068",
    "address": "730 East 236th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06138-0001",
    "address": "10015 4th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03173-0055",
    "address": "103-11 68th Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02179-0095",
    "address": "105 Pinhurst Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01561-0001",
    "address": "401 East 81st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03319-0029",
    "address": "1 East 198th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03398-0097",
    "address": "4295 Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03398-0087",
    "address": "4315 Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00186-0001",
    "address": "41-43 39 Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09712-0169",
    "address": "142-20 84 Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02456-0163",
    "address": "1188 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01222-0009",
    "address": "65-15 38 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05122-0029",
    "address": "134-54 Maple Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04981-0078",
    "address": "140-33 34 Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00498-7502",
    "address": "543 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03094-0005",
    "address": "92-06 63rd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03332-0072",
    "address": "3055 Decatur Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04310-0001",
    "address": "1144 Pelham Parkway South",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03799-0012",
    "address": "2039 Blackrock Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00487-0012",
    "address": "383 West Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04550-0021",
    "address": "2964 Williamsbridge Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00511-0006",
    "address": "580 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00512-0020",
    "address": "579 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00990-0069",
    "address": "58 2nd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02202-0033",
    "address": "425 West 205th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00780-0007",
    "address": "259 West 30th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00805-0019",
    "address": "135 West 29th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04703-0001",
    "address": "3830 Paulding Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03395-0047",
    "address": "530 East 234th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00230-0001",
    "address": "47-36 36th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10789-0279",
    "address": "95-20 222nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05197-7501",
    "address": "931 Coney Island Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00183-0299",
    "address": "39-15 Skillman Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02471-0036",
    "address": "1015 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-05491-7501",
    "address": "119 Cortelyou Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03224-0020",
    "address": "114 West 183rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02844-0095",
    "address": "1475 Wythe Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02515-0009",
    "address": "1192-96 Nelson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02823-0036",
    "address": "1684-86 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02800-0019",
    "address": "1815 Monroe Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02801-0013",
    "address": "1860 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02869-0070",
    "address": "1878 Harrison Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02814-0025",
    "address": "1930 Anthony Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03336-0027",
    "address": "3265 Bainbridge Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02611-0104",
    "address": "47-10/10A Grand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05135-0057",
    "address": "137-05 Franklin Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03256-0144",
    "address": "2907 Kingsbridge Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02266-0081",
    "address": "114-03 Queens Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04274-0064",
    "address": "1960 Williamsbridge Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02432-0047",
    "address": "309 E 164 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007870020",
    "address": "241 West 37th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3052870001",
    "address": "10-16 Ocean Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054230049",
    "address": "716 Ocean Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01235-0070",
    "address": "52-05 39th Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00469-7502",
    "address": "111 Third Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02814-0001",
    "address": "307 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00860-0055",
    "address": "32 East 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06527-0050",
    "address": "144-55 Melbourne Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03321-0043",
    "address": "83-60 118 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-01494-0050",
    "address": "9 Deppe Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02243-0045",
    "address": "10 Park Terrace East",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01516-0033",
    "address": "86-15 Elmhurst Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05263-0026",
    "address": "35-30 153rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05049-0032",
    "address": "41-42 Parsons Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05024-0024",
    "address": "144-44 38th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-11434-0050",
    "address": "88-25 155 Avenue,",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02477-0007",
    "address": "1014 GERARD AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01010-0015",
    "address": "123 West 57th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01486-0049",
    "address": "1410 York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02344-0112",
    "address": "120 EAST 144 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02117-0007",
    "address": "3810 BROADWAY",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03169-0002",
    "address": "2066 MORRIS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10819-0001",
    "address": "92-41 190th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09738-0114",
    "address": "143-50 HOOVER AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05016-0007",
    "address": "147-35 38th Ave,",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02724-0186",
    "address": "949 Southern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03304-0103",
    "address": "2788-2790 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03285-0028",
    "address": "2986 MARION AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03249-0025",
    "address": "80 STRONG STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03343-0060",
    "address": "3288 RESERVOIR OVAL EAST",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01488-0042",
    "address": "40-37 77TH ST,",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087710135",
    "address": "1625 EMMONS AVENUE,",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02180-0070",
    "address": "24 Bennett Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02180-0192",
    "address": "120 Bennett Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05115-0024",
    "address": "707 E 242nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05115-0001",
    "address": "735 E 242nd",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02057-0046",
    "address": "270 CONVENT AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00779-0049",
    "address": "208 WEST 30 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02174-0166",
    "address": "40 Arden St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05021-0001",
    "address": "142-01 41st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05268-0019",
    "address": "154-08 NORTHERN BOULEVARD",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008467502",
    "address": "10 East 18th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02763-0190",
    "address": "1290 LAFAYETTE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00888-0034",
    "address": "310 Prospect Park West",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05330-0001",
    "address": "157-11 SANFORD AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02869-0058",
    "address": "109 WEST TREMONT AVENUE,",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028570090",
    "address": "1405 PLAZA DRIVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3025780001",
    "address": "256 GREENPOINT AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074330150",
    "address": "2555 E 12th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09231-7502",
    "address": "119-40 METROPOLITAN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00825-0071",
    "address": "40 West 24th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02213-0018",
    "address": "69-40 108th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02213-0001",
    "address": "69-39 Yellowstone Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03191-0001",
    "address": "71-11 Yellowstone Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021760119",
    "address": "728 West 181st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06792-0015",
    "address": "2992 Nostrand",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01774-7501",
    "address": "158 East 126th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5-07469-0200",
    "address": "55 Tyrellan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01715-0022",
    "address": "545 East 116th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00871-0074",
    "address": "110 E 16th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050837503",
    "address": "2100 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02371-0042",
    "address": "467 Keap Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00801-0061",
    "address": "134 W 26th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014960013",
    "address": "17 E 84 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011210043",
    "address": "22-24 W 69 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00793-0014",
    "address": "141 West 17th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00890-0054",
    "address": "152 East 35th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01506-0018",
    "address": "30 East 95th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00512-7502",
    "address": "599 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03324-0041",
    "address": "3418 Gates Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03324-0045",
    "address": "3424 Gates Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04994-0017",
    "address": "667 E 233rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00850-0059",
    "address": "26 East 22nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01526-0001",
    "address": "8024 BROADWAY",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02240-0017",
    "address": "145 Seaman Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02243-0335",
    "address": "30 Park Terrace E",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00621-0001",
    "address": "32-85 33rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01067-0018",
    "address": "425 W 57th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02225-0020",
    "address": "610 W 204th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03100-0033",
    "address": "94-19 66th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03156-0106",
    "address": "94-20 66th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02127-0035",
    "address": "105 Audubon",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02813-0009",
    "address": "2034 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02139-0345",
    "address": "700 W 172nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00209-7501",
    "address": "424 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01304-0025",
    "address": "40-11 72nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02130-0022",
    "address": "555 W 173rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00847-0050",
    "address": "40 East 19th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01867-0060",
    "address": "54 Morningisde Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02179-0269",
    "address": "240 Cabrini Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00801-0030",
    "address": "107 W 25th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00798-0017",
    "address": "147 W 22nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00253-0061",
    "address": "76 REMSEN ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03103-0026",
    "address": "2350 Beaumont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02868-0100",
    "address": "1924 University Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4114510050",
    "address": "9002 153rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4162300044",
    "address": "130 Beach 121st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00654-0034",
    "address": "24-51 38th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04172-0007",
    "address": "3070 Roberts Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01396-0013",
    "address": "1052 Eastern Pkwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032550071",
    "address": "3343 Sedgwick Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01510-0027",
    "address": "157 East 81st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03308-0030",
    "address": "225 East 202nd StreetBronx",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05707-0040",
    "address": "233 Naples Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03326-0032",
    "address": "92 East 208th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03228-0021",
    "address": "1920 Osborne Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03214-0074",
    "address": "2525 Aqueduct Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0163",
    "address": "854 W 180th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01905-0036",
    "address": "100 West 121st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01823-0063",
    "address": "1867 7th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02418-0005",
    "address": "323 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01621-0036",
    "address": "80 East 116 St. New York",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02732-0005",
    "address": "68 Richardson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01881-0017",
    "address": "229 West 109th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01145-7502",
    "address": "658 BERGEN STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03235-7503",
    "address": "794HART STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02471-0024",
    "address": "1035 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00350-7501",
    "address": "20 Clinton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00480-7502",
    "address": "374 Broome Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01570-0031",
    "address": "434 E 91st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01059-0008",
    "address": "447-449 W 49th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09375-0212",
    "address": "9330 Vanwyck Expr",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01192-0046",
    "address": "960 Franklin Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03270-0049",
    "address": "226 W 238th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01569-0029",
    "address": "434 E 90th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00621-0027",
    "address": "97 Charles St,",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00863-0001",
    "address": "339 5th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03149-0056",
    "address": "2033 Valentine Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031840019",
    "address": "2406 Walton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03332-0030",
    "address": "3080 Hull Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04510-0028",
    "address": "2758 Cruger Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00831-0020",
    "address": "1200 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01876-7501",
    "address": "209 W 104th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01196-0035",
    "address": "227 Central Park West",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01497-0005",
    "address": "3 E 85th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01206-0032",
    "address": "325 Central Park West",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01182-0012",
    "address": "345 W 70th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05087-0032",
    "address": "128 Linden Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01153-0010",
    "address": "93 Underhill Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06114-0053",
    "address": "361 95th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05714-0033",
    "address": "864 60th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04834-0052",
    "address": "4170 Carpenter Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00444-0061",
    "address": "335 Carroll Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033180056",
    "address": "2771 Morris Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2028910064",
    "address": "260 E. 176 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2031500003",
    "address": "2234-2240 Ryer Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1008180058",
    "address": "12 W 17th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004980015",
    "address": "547 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4013040021",
    "address": "40-19 72nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4033240050",
    "address": "118-09 83rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3039660001",
    "address": "284 Warwick St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011180036",
    "address": "55 CENTRAL PARK WEST",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3065140070",
    "address": "1175 MCDONLAD AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004977503",
    "address": "542 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020710015",
    "address": "51 Hamilton Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004470030",
    "address": "11-22 44th Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4026110121",
    "address": "49-00 Maspeth Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032790016",
    "address": "398 Oliver Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4014337501",
    "address": "85-11 34th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008590077",
    "address": "10 E 30th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018720037",
    "address": "204 W 101st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018730027",
    "address": "205 West 101st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000920034",
    "address": "25 Beekman St",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010650025",
    "address": "411 W 55th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3062417501",
    "address": "7608 BAY PKWY",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015850036",
    "address": "530 E 89th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000200021",
    "address": "18 Bridge Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010150010",
    "address": "249 W 43rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025180028",
    "address": "132 W 169th ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4099380078",
    "address": "86-45 Edgerton Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006990001",
    "address": "43-19 30th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4061840029",
    "address": "216-01 38th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3033060006",
    "address": "309 Central Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029210023",
    "address": "11 Catherine St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4055360001",
    "address": "45-21 194th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029270090",
    "address": "320 MASPETH AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004750056",
    "address": "33 Greene St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006980044",
    "address": "510 West 27th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4019860001",
    "address": "104-18 42 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032660090",
    "address": "3044 ALBANY CRESCENT",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3075760021",
    "address": "2233 Nostrand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007800013",
    "address": "247 West 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000920032",
    "address": "19 Beekman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022190037",
    "address": "270 NAGLE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030610010",
    "address": "140 Montrose Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3003527501",
    "address": "34-52 Carroll Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029980018",
    "address": "1806 VYSE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014390019",
    "address": "337 E 64th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019760056",
    "address": "532-38 West 122nd St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015400014",
    "address": "231 E 94th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006100017",
    "address": "160 W 10th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015430005",
    "address": "305 E 80th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3044070030",
    "address": "1000 Shepherd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019300053",
    "address": "256 West 125th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006350033",
    "address": "35-02 36 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039730005",
    "address": "1412 Zerega Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006730034",
    "address": "34-26 41st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3072660009",
    "address": "1204 Neptune Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3031557501",
    "address": "184 NOLL STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3032707501",
    "address": "286 STANHOPE STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3038810040",
    "address": "812 Snediker Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032840001",
    "address": "2820 Marion Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020090033",
    "address": "611 LENOX AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008890001",
    "address": "500 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011680010",
    "address": "2161 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007930022",
    "address": "121 W 17th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008590058",
    "address": "34 E 30th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006280012",
    "address": "28-15 34th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007610037",
    "address": "555 8th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3036210001",
    "address": "7 HEGEMAN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032870100",
    "address": "2661 MarionAve",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026880035",
    "address": "853 Macy Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007780034",
    "address": "208 West 29th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014280017",
    "address": "235 East 73rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058290001",
    "address": "6501 6th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5079710250",
    "address": "236 Richmond Valley Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1001940042",
    "address": "401 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008930082",
    "address": "106 East 38 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031570059",
    "address": "2175 Ryer Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3060830052",
    "address": "55 92nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007350080",
    "address": "4416 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005430015",
    "address": "122 West 3rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010210012",
    "address": "225 West 49th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4093750215",
    "address": "93-38 Van Wyck Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (13)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2042490042",
    "address": "2023 Burr Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022430386",
    "address": "83 Park Terrace West",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2043240001",
    "address": "2126 Muliner Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020890033",
    "address": "3495 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005640034",
    "address": "826 Boradway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2051150028",
    "address": "708-710 East 243rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018490002",
    "address": "351 west 114th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019097501",
    "address": "114 West 125th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000490006",
    "address": "10-15 46th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3019607501",
    "address": "430 Clinton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087237502",
    "address": "1180 Brighton Beach Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022500018",
    "address": "580 West 215th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007690031",
    "address": "205 West 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012490036",
    "address": "575 West End Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021100037",
    "address": "421 WEST 162 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023837501",
    "address": "98 Havemeyer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019540011",
    "address": "400 West 128th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015400018",
    "address": "239 East 94th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004890009",
    "address": "73-75 Sullivan Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020980023",
    "address": "605 West 151 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1020480021",
    "address": "580 St. Nicholas Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021150001",
    "address": "559 West 156th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031860017",
    "address": "2218 Jerome Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4082140008",
    "address": "248-12 Northern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4033717501",
    "address": "21-16 Greene Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012830064",
    "address": "8 East 48th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004867501",
    "address": "472 Broome Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030900049",
    "address": "684 East 189th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024160001",
    "address": "321 Wythe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3025560058",
    "address": "44 Kent Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4014677501",
    "address": "93-05 37th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019910032",
    "address": "490 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067390047",
    "address": "1704 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3081190068",
    "address": "808-814 East 94th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031430179",
    "address": "305 East 182nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021680036",
    "address": "315 Wadsworth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009930005",
    "address": "143 West 40th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010070061",
    "address": "853 7th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010110013",
    "address": "145 West 58th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2048250080",
    "address": "680 East 224th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025320043",
    "address": "1307 Merriam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057790820",
    "address": "3840 Greystone Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006090047",
    "address": "105 West 13th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3070227501",
    "address": "2882 West 15th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3055300019",
    "address": "1535 63rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4117470052",
    "address": "125-14 Rockaway Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014500043",
    "address": "332 East 76th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4157800075",
    "address": "2-29 Beach 20th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007540017",
    "address": "228 46th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4001617501",
    "address": "43-42 45th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4019390011",
    "address": "54-25 101st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011630001",
    "address": "246 West End Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033560164",
    "address": "3505 Decatur Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1001717501",
    "address": "356 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004980020",
    "address": "537 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002100026",
    "address": "45 Lispenard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011200061",
    "address": "74 West 68th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022880013",
    "address": "61 North 11 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008950066",
    "address": "140 E 40th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4099137501",
    "address": "178-02 Hillside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032130051",
    "address": "2460-70 University Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3015920100",
    "address": "333 Hart St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4012810054",
    "address": "35-45 81st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018210014",
    "address": "127 W 111th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4001840037",
    "address": "41-42 42 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4055987501",
    "address": "175-10 56 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022900008",
    "address": "460 Willis Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004227501",
    "address": "27-17 42nd Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004850021",
    "address": "106 Spring St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4019557501",
    "address": "54-09 108th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058710069",
    "address": "237 Ovington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2029400065",
    "address": "1695 BOSTON ROAD",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011200014",
    "address": "27 WEST 67 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4049440001",
    "address": "33-09 College Point Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4050500020",
    "address": "144-44 41st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008000074",
    "address": "164 W 25th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011560025",
    "address": "500 St Marks Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4030820082",
    "address": "63-89 Saunders St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011560070",
    "address": "565 Prospect Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031870030",
    "address": "2357 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028720216",
    "address": "1475 Jesup Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033370015",
    "address": "3318 Steuben Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032480163",
    "address": "150 West 195th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002127501",
    "address": "50-08 39th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4052650001",
    "address": "154-19 Northern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4113967501",
    "address": "86-10 Dumont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032920019",
    "address": "2968 Perry Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026000187",
    "address": "869 E 147th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3013820004",
    "address": "283 Albany Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031750026",
    "address": "2519 Creston Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3002240005",
    "address": "107 Columbia Heights",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037370049",
    "address": "1175 Evergreen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037370058",
    "address": "1155 Evergreen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019440018",
    "address": "400-404 Manhattan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019450007",
    "address": "357-359 W 118th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029830030",
    "address": "1705 Hoe Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021160061",
    "address": "551 W 157th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037370070",
    "address": "1125 Evergreen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037370062",
    "address": "1145 Evergreen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029400032",
    "address": "1738 Crotona Park E",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4012720001",
    "address": "35-05 72nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4082860185",
    "address": "242-02 61st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4018720007",
    "address": "56-25 92nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002510015",
    "address": "47-15 33rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023400011",
    "address": "5 Canal Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004467502",
    "address": "99 E 4th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021647501",
    "address": "4260 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003970012",
    "address": "157 East 2nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011750001",
    "address": "779 Classon Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3039720012",
    "address": "259 Essex St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4050440036",
    "address": "136-72 41st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074640001",
    "address": "2601 E 19th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3033290016",
    "address": "290 St Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4029280001",
    "address": "61-21 Eliot Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3052160069",
    "address": "479 E 29th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004850022",
    "address": "93 Mercer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4005790055",
    "address": "25-40 31 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010460001",
    "address": "357 W 55th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000540006",
    "address": "11-36 45th Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4039980001",
    "address": "123-15 14th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006260001",
    "address": "34-15 31st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1001357510",
    "address": "149 Church St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3003477501",
    "address": "70 President St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4067977502",
    "address": "71-2 Sutton Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018710035",
    "address": "814 Amsterdam Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029900012",
    "address": "270 Randolph St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029900042",
    "address": "1293 Flushing Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3021600018",
    "address": "56 S 11th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005290027",
    "address": "35 Bond St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050000200",
    "address": "1405 Brooklyn Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3088330001",
    "address": "2433 KNAPP STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3026997501",
    "address": "247 DRIGGS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022830040",
    "address": "475 EAST 138 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028570051",
    "address": "1419 Inwood Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018220012",
    "address": "127 WEST 112 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3027410003",
    "address": "526 UNION AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050640036",
    "address": "54 CLARKSON AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023190160",
    "address": "224 East 135 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050520045",
    "address": "125 Parkside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3049640040",
    "address": "1350 New York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3049670040",
    "address": "1351 New York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3049810001",
    "address": "1401 New York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009340015",
    "address": "332 EAST 29 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037710037",
    "address": "366 PENNSYLVANIA AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008220031",
    "address": "156 5 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008320053",
    "address": "12 WEST 31 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020300021",
    "address": "215 West 144 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020300017",
    "address": "223 West 144 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033260018",
    "address": "85 EAST MOSHOLU PARKWAY NORTH",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030060084",
    "address": "1314-1320 West Farms Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015830009",
    "address": "519 East 86 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019467502",
    "address": "450 Manhattan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4032580020; BBL #2: 4032587503",
    "address": "109-15 72 ROAD",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021770028",
    "address": "5-9 PINEHURST AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008770009",
    "address": "60 GRAMERCY PARK",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025160026",
    "address": "136 WEST 168 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3027197501",
    "address": "460 Manhattan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010080026",
    "address": "105 WEST 55 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2045120005",
    "address": "2714 WALLACE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013290035",
    "address": "222 EAST 56 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4050037502",
    "address": "144-38 35 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4005340001",
    "address": "14-53 31 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02990-0034",
    "address": "1693 Vyse Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03061-0032",
    "address": "2005 Monterey Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02724-7502",
    "address": "985 Simpson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02390-7501",
    "address": "326 Wythe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02415-7503",
    "address": "356-360 Wythe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021390350",
    "address": "121-123 Haven Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033040085",
    "address": "2754 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2049980066",
    "address": "710 East 235th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022150326",
    "address": "99 Marble Hill Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039800020",
    "address": "2512 Tratman Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005410001;1005418001",
    "address": "40 Washington Square South",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460026",
    "address": "21-29 West 4th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005520026",
    "address": "37-39 Washington Sq W / 131 W 4th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005470030",
    "address": "715-725 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005350008",
    "address": "70 Washington Square South",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005400014",
    "address": "110 West 3rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460011",
    "address": "35 W 4th St / 237 Greene St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460001",
    "address": "79 Washington Sq E / 43-51 W 4th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005520024",
    "address": "33 Washington Square West",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005320008",
    "address": "240 Mercer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005470005",
    "address": "24 Waverly Place / 247 Greene St",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005480004",
    "address": "5-11 University Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460021",
    "address": "19 West 4th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005240066",
    "address": "100-110 Bleecker Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005430053",
    "address": "133-139 MacDougal Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005387501",
    "address": "238 Thompson St / 58 Washington Sq S",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460031",
    "address": "4-6 Washington Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460008",
    "address": "26 Washington Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005470018",
    "address": "285 Mercer Street / 10 Waverly Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005510016",
    "address": "27 Washington Square North",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005460030",
    "address": "31 West 4th St / 234-238 Greene St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005417501",
    "address": "89 W 3rd St / 245 Sullivan St",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028400049",
    "address": "106-108 Marcy Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030290065",
    "address": "195 Morgan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02035-0001",
    "address": "247 W 149th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2028370001",
    "address": "103 Hawkstone Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4071170002",
    "address": "188-01 71 Circle",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4071170300",
    "address": "60-01 194 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4071150002",
    "address": "69-30 186 LANE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012470040",
    "address": "310 W 86th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4026110508",
    "address": "46-45 Metropolitan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025200045",
    "address": "1401 Edward L Grant Highway",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02623-0060",
    "address": "611 East 149 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03511-0072",
    "address": "656 Howard Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02879-0149",
    "address": "1840 Sedgwick Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03533-0031",
    "address": "99 Tapscott Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03511-0065",
    "address": "642 Howard Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03533-0040",
    "address": "680 Howard Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04694-0061",
    "address": "446 East 98th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027740349",
    "address": "1281 Viele Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02235-7509",
    "address": "8 Lynch Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3051260021",
    "address": "973 Flatbush Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023560001",
    "address": "206 Kent Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01896-7503",
    "address": "159 Classon Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02224-7505",
    "address": "23 Heyward Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02135-7503",
    "address": "34 South 9th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02372-0001",
    "address": "452 Keap Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01734-7508",
    "address": "504 Park Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02240-7516",
    "address": "5 Lorimer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02230-7504",
    "address": "15 Lynch Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018997509",
    "address": "116 Skillman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022357509",
    "address": "8 Lynch St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010690024",
    "address": "504 West 41st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3065637501 ; 3065630048",
    "address": "2345 60th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3013060041",
    "address": "115 Empire Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-05927-0043",
    "address": "7420 RIDGE BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2055190091",
    "address": "280 Longstreet Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0095",
    "address": "98-17 Horace Harding Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0085",
    "address": "98-23 Horace Harding Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0075",
    "address": "98-40 57th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0080",
    "address": "98-38 57th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0080; 4-01918-0075",
    "address": "9840 57 AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-01918-0107",
    "address": "97-11 Horace Harding Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01166-0014",
    "address": "231 West 74th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01166-0013",
    "address": "233 West 74th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02976-0082",
    "address": "1357 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022500072",
    "address": "270 Seaman Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-01725-0500",
    "address": "1130 South Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01678-0001",
    "address": "2065 1st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01656-0001",
    "address": "2071 2nd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3007120028",
    "address": "252 40 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01863-7501",
    "address": "143 West 108th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04586-0201",
    "address": "894 Fountain Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04586-0202",
    "address": "10 Schroeders Walk",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04586-0204",
    "address": "881 Erskine St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02443-0080",
    "address": "780 Concourse Village West",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02443-9080",
    "address": "790 Concourse Village West",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00890-0011",
    "address": "115 East 34th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0110",
    "address": "9707 HORACE HARD EXPR",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0067",
    "address": "9728 57 AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3025650001",
    "address": "62-72 West Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3032300002",
    "address": "1143 Dekalb Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0062",
    "address": "97-22 57th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01918-0055",
    "address": "9608 Junction Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02136-0245",
    "address": "670 West 168th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3025680001",
    "address": "42-56 West Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022927502",
    "address": "428 East 148 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01246-0007",
    "address": "120 Riverside Dr",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03328-0026",
    "address": "380 Grove Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04970-0001",
    "address": "36-35 College Point Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00541-0023",
    "address": "55 Washington Square South",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01341-0012",
    "address": "1620 Pacific Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02172-0001; 3-02176-0001",
    "address": "99 Wilson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02952-7501",
    "address": "771-775 Crotona Park North",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066787502; 3066780068",
    "address": "390 Kings Hwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3039530045",
    "address": "2941Atlantic Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030190008",
    "address": "930 Grand Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3046200050",
    "address": "631 Utica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3036750014",
    "address": "1648 East New York Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4093290010",
    "address": "119-24 Jamaica Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4035610015",
    "address": "17-14 Hancock Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2050330034",
    "address": "4301 Bronx Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2028550016",
    "address": "1253 Jerome Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2039060061",
    "address": "1112 East Tremont Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-02546-0067",
    "address": "621 E 132nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02072-0036",
    "address": "166 Carlton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03684-0001",
    "address": "315 Liberty Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00331-0001",
    "address": "504 Grand Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02592-0021",
    "address": "820 East 141th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4050507502",
    "address": "14449 BARCLAY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013910034",
    "address": "840 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05906-0331",
    "address": "3720 Independence Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4049430036",
    "address": "133-10 32nd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02638-0001",
    "address": "890 Trinity Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02089-0029",
    "address": "601 West 142nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-15853-7502",
    "address": "4519 ROCK BCH BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-02873-0054",
    "address": "1437 Shakespeare Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00918-0035",
    "address": "242 East 38th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-12483-0030",
    "address": "123-27 Merrick Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04387-0001; 4-04387-0101",
    "address": "31-40 - 31-50 Whitestone Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00294-0150",
    "address": "29-00 Review Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01740-0007",
    "address": "650 Lenox Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01785-0001",
    "address": "168 Kosciuszko Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-04754-0001",
    "address": "160-31 16th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04744-0028",
    "address": "157-57 17th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08821-0001",
    "address": "2212 Plumb St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01137-7501",
    "address": "618 Dean St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02614-0041",
    "address": "1187 Boston Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "Not Available",
    "address": "75 West Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-03866-0005",
    "address": "1585 East 172nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02876-0088",
    "address": "1640 University Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054747501",
    "address": "1850-1860 52nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054687502",
    "address": "1865 52nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05655-0221",
    "address": "4240 Boston Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00522-0012",
    "address": "636 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00587-0018",
    "address": "3235 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01066-0053",
    "address": "442 West 57th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02087-0050",
    "address": "640 W 139 St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01080-0030",
    "address": "755 10th Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00691-0043",
    "address": "520 w 20th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01225-0052",
    "address": "150 W 95th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3026660201",
    "address": "120 Apollo Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087070375",
    "address": "8-44 Brighton 11th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4008000010",
    "address": "19-40 42 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028570064",
    "address": "25 west 170th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5024507507",
    "address": "120 Devon loop`",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4011590069",
    "address": "32-31 57 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005630024",
    "address": "36 East 12th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017510025",
    "address": "716 Myrtle ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027630252",
    "address": "720 Hunts Point ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4005870029",
    "address": "32-15 30TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002150022",
    "address": "3816 Skillman ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032970052",
    "address": "2921 Briggs ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021740175",
    "address": "32 ARDEN ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033020042",
    "address": "246 e 199th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021360090",
    "address": "645 West 160th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2032920023",
    "address": "2974 Perry ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005447503",
    "address": "38 Cooper Sq",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01827-0001",
    "address": "2050 Frederick Douglas Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04342-0046",
    "address": "2241 White Plains Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03559-0001",
    "address": "247 DUMONT AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03574-0001",
    "address": "344 CHESTER ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03587-0001",
    "address": "359 BRISTOL ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03575-0011",
    "address": "674 ROCKAWAY AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03601-0026",
    "address": "190 RIVERDALE AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03588-0001",
    "address": "383 BRISTOL ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03573-0001",
    "address": "338 BRISTOL ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08156-0001",
    "address": "570 East 108th Street (10237 Farragut Road)",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01016-0005",
    "address": "245 West 44 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01016-0055",
    "address": "242 West 45 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01016-0011",
    "address": "235 West 44 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01016-0058",
    "address": "252 West 45th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00406-7501",
    "address": "25-08 40th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01901-0001",
    "address": "210 Clinton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-01902-0022",
    "address": "165 Clinton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-00968-0001",
    "address": "222 First Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00162-0001",
    "address": "30 Flatbush",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3076897501",
    "address": "1495 EAST 28TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057097501",
    "address": "3050 Corlear Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018770037",
    "address": "206 West 106th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018770039",
    "address": "206 West 106th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02137-0131",
    "address": "610 West 164th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01363-0037",
    "address": "424 E. 52 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01363-0012",
    "address": "433 E. 51 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01363-0031",
    "address": "434 E. 52 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03108-0008",
    "address": "800-820 East 180th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2044340001",
    "address": "735 MACE AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3046150011",
    "address": "94 Rockaway Pkway,",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032790034",
    "address": "396 East 199 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039200029",
    "address": "1801 Archer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-12516-0057",
    "address": "122-20 Merrick Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02019-0001",
    "address": "945 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01339-0021",
    "address": "1956 Atlantic Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003467502",
    "address": "155 Delancey St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01247-0011",
    "address": "792 STERLING PLACE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02955-0040",
    "address": "805 Fairmount Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-02950-0030",
    "address": "709-715 Fairmount Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-02924-7501",
    "address": "1880 Bathgate Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-09419-0033",
    "address": "101-09 103rd Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-02947-7501",
    "address": "1910 Arthur Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-15638-0001",
    "address": "120 Beach 19th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00576-0042",
    "address": "66 5th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008800009",
    "address": "111 East 24th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2043220001",
    "address": "2121 Matthews Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2028250010",
    "address": "1750 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028270053",
    "address": "1881 MORRIS AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2028870094:202870088",
    "address": "1420-36 CLAY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028870088",
    "address": "1420-36 CLAY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028870094",
    "address": "1420-36 CLAY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2031610030",
    "address": "2081 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04194-0032",
    "address": "2916 Saint Theresa Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01889-0001",
    "address": "143 Waverly Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4118860021",
    "address": "132-15 Nassau Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02267-7501",
    "address": "76-05 113th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03159-0042",
    "address": "2366 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01968-0031",
    "address": "25 Convent Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02277-0082",
    "address": "112 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02391-0052",
    "address": "979 Brook Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02899-0058",
    "address": "4077 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02054-0092",
    "address": "48 St Nicholas Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01878-0042",
    "address": "220 West 107th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00595-7507",
    "address": "481 Washington Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01131-0031",
    "address": "120 West 60th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00253-0017",
    "address": "47-11 Van Dam Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02512-0059",
    "address": "1030 Nelson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04970-0035",
    "address": "710 East 37th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02741-0047",
    "address": "15 Jackson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02170-0006",
    "address": "4396 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01213-0062",
    "address": "473-475 Amsterdam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03320-0044",
    "address": "222 Bedford Park Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03006-0026",
    "address": "1000 Freeman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02601-0024",
    "address": "476-480 Austin Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01977-0018",
    "address": "521 West 122nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02179-0425",
    "address": "825 West 187th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04833-0028",
    "address": "655 East 230th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03468-0050",
    "address": "1-11 De Sales Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02217-0039",
    "address": "192-198 Nagle Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03281-0045",
    "address": "354 East Mosholu Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04289-0020",
    "address": "764-768 Brady Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-07674-7501",
    "address": "227-01 69 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05003-0019",
    "address": "144-30 35th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01495-0032",
    "address": "39-53 East 83rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02529-0063",
    "address": "1261 Merriam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03253-0054",
    "address": "2755-61 Sedgwick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0023",
    "address": "395 Fort Washington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02855-0051",
    "address": "1298 Inwood Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00539-0023",
    "address": "221 Thompson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00229-0005",
    "address": "349 Canal Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02215-0591",
    "address": "120 West 228th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00819-0019",
    "address": "33 West 17 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-02153-0040",
    "address": "550 West 180th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02122-0088",
    "address": "545 West 164th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05334-0006",
    "address": "114 Albemarle Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02522-0043",
    "address": "1360 Ogden Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00072-0027",
    "address": "85 South Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-00104-0017",
    "address": "50-20 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02603-0067",
    "address": "576 Timpson Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00160-0029",
    "address": "263 Livingston Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02876-0065",
    "address": "1592 University Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02051-0045",
    "address": "678 Saint Nicholas Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00597-0007",
    "address": "100 Vandam Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02136-0111",
    "address": "894 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00632-0075",
    "address": "34-01 28 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05123-0004",
    "address": "134-14 Franklin Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02690-7502",
    "address": "890 Prospect Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02068-0013",
    "address": "445 West 153rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02872-0054",
    "address": "1400 Jesup Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02109-0070",
    "address": "2 Jumel Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02075-0008",
    "address": "527 West 143rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01724-0033",
    "address": "1 West 126th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07620-7501",
    "address": "1673 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03512-0014",
    "address": "625 Howard Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01174-0018",
    "address": "484-490 Sterling Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02456-0008",
    "address": "1064 Caroll Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02506-0147",
    "address": "1307 Edward L Grant Highway",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04632-0018",
    "address": "196 Rockaway Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01975-0029",
    "address": "1230 Amsterdam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01976-0020",
    "address": "509 West 121st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01976-0019",
    "address": "517 West 121st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01922-0024",
    "address": "121 St Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03805-7501",
    "address": "2026 Westchester Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-12529-0238",
    "address": "170-06 Baisley Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02170-0336",
    "address": "46-52 Wadsworth Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0003",
    "address": "1-3 Cabrini Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0042",
    "address": "9 Cabrini Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01893-7501",
    "address": "301 West 108th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00616-0027",
    "address": "1 Jane Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0142",
    "address": "69 Pinehurst Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00619-0033;1-00619-0026;1-00619-0050",
    "address": "95 Christopher St & 218 West 10th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00619-0033",
    "address": "95 Christopher Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05048-0029",
    "address": "41-08 Parsons Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02063-0054",
    "address": "452 West 149th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02608-0078",
    "address": "341-355 Kingsland Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002450007",
    "address": "327 Cherry Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031000014",
    "address": "770 Grote Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4071280010",
    "address": "196-35 Peck Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037860016",
    "address": "1794 East 172nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4003440001",
    "address": "25-05 37th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3075530041",
    "address": "2893 Bedford Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021060050",
    "address": "2987 Frederick Douglass Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021650069",
    "address": "601 West 183rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4162580006",
    "address": "445 Beach 135th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087600060",
    "address": "1830 Shore Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022070002",
    "address": "250 Hooper Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5076640001",
    "address": "6581 Hylan Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008487502",
    "address": "890 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058730084",
    "address": "415 Ovington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4101410043",
    "address": "108-43 Sutphin Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031820004",
    "address": "2240 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016340003",
    "address": "105 East 106th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008040001",
    "address": "333 7th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3043690001",
    "address": "530 Stanley Aveue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4005420008",
    "address": "23-15 Newton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4110180021",
    "address": "114-36 202th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006510047",
    "address": "173-177 25 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4161840001",
    "address": "140 Beach 112 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2059000150",
    "address": "Broadway at West 242nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3009210001",
    "address": "Louisiana Ave at Flatlands Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3016430036",
    "address": "784 Monroe St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017390011",
    "address": "662 Park Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3021030004",
    "address": "DeKalb Ave at Adelphi St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024540001",
    "address": "17 South 6th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3035700001",
    "address": "Dumont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3036040001",
    "address": "411 Thatford St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3043920001",
    "address": "1028 Vermont St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3048110001",
    "address": "600 Kingston Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3064180001",
    "address": "8850 14th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029050030",
    "address": "1655 Washington Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3070540045",
    "address": "2961-89 West 27th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3079980005",
    "address": "6565 Flatlands Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3085900600",
    "address": "2927 Gerritsen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032220062",
    "address": "2151 University Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032230050",
    "address": "181 Hall of Fame Ter",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4003540001",
    "address": "36-36 10th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4022480100",
    "address": "7125 113th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4038660070",
    "address": "1 Forest Park Dr",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4047290001",
    "address": "154-60 17th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4067890001",
    "address": "164th St at Jewel Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4072900001",
    "address": "E/O Aberdeen Rd at 193rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4086160001",
    "address": "85th Ave at 249th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4087170001",
    "address": "80-51 261st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4098670002",
    "address": "165-65 84th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4109440301",
    "address": "204-00 Hollis Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032470001",
    "address": "2990 Goulden Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4161890050",
    "address": "Boardwalk Beach 106th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5000060021",
    "address": "54 Central Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5000490182",
    "address": "55 Layton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5003080001",
    "address": "11 Clove Lakes Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032720001",
    "address": "204th St E/O Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5006100127",
    "address": "60 Foote Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026050040",
    "address": "Rikers Island",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4020180001",
    "address": "52-1 Grand Central Pkwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2056410280",
    "address": "210 City Island Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2059370440",
    "address": "675 West 252nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3001390001",
    "address": "209 Joralemon St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011830001",
    "address": "Eastern Pkwy at Underhill Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3048290001",
    "address": "541 Clarkson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3048120001",
    "address": "645 Kingston Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3048290002",
    "address": "581 Clarkson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008780020",
    "address": "17 Lexington Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4015000002",
    "address": "77-10 41st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4059170001",
    "address": "420 Weaver Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4065170001",
    "address": "66-60 Kissena Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4068580001",
    "address": "82-41 Parsons Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4074900002",
    "address": "222-11 56th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5000070012",
    "address": "18 Richmond Ter",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5020400001",
    "address": "2800-U Victory Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002410013",
    "address": "270 South St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016690001",
    "address": "1914 Second Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020520001",
    "address": "151st St at Bradhurst Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024930009",
    "address": "Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030300006",
    "address": "2144 Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033250005",
    "address": "3016 Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005830001",
    "address": "645 Clinton St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033300060",
    "address": "411 East 203rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024670001",
    "address": "390 Kent Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004570007",
    "address": "Classified DHS Location",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5000090009",
    "address": "51 Stuyvesant Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032860014",
    "address": "2556 Bainbridge Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002750003",
    "address": "80 Henry St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002740006",
    "address": "134 Madison St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029040034",
    "address": "1593 Washington Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5005040049",
    "address": "66 Swan St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3015480019",
    "address": "1001 Herkimer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3001970028",
    "address": "88 3rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023030058",
    "address": "349 East 140th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018080008",
    "address": "413 East 120th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000750001",
    "address": "46-01 21st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000340037",
    "address": "100 Old Slip",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000980009",
    "address": "Classified NYPD Location",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019200029",
    "address": "515 Malcolm X Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3070690014",
    "address": "3010 West 25th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5027900001",
    "address": "798 Travis Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5029650064",
    "address": "376 Tompkins Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000350021",
    "address": "11 Front St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032740001",
    "address": "401 Bedford Park Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5033550001",
    "address": "621 Father Capodanno Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3031560001",
    "address": "95 Evergreen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011090099",
    "address": "12th Ave at West 59th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4100920001",
    "address": "150-02 Jamaica Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006120250",
    "address": "700 Columbia St",
    "distress_score": 50,
    "signals": [
      "Low EUI (4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023310022",
    "address": "319 East 149th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033280010",
    "address": "3518 Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3045550001",
    "address": "803 Forbell St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004100038",
    "address": "105-113 Essex St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3060360001",
    "address": "8501 5th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031890009",
    "address": "2476 Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3061400001",
    "address": "Shore Rd at 95th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008690074",
    "address": "455 5th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027810306",
    "address": "2 Farragut St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002620025",
    "address": "397 Cherry St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4153500001",
    "address": "West 22nd Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000830018",
    "address": "45-40 Court Sq",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4096570001",
    "address": "80-25 126th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000740001",
    "address": "South St",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009910050",
    "address": "600 East 23rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016330013",
    "address": "1680 Lexington Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027800073",
    "address": "800 Food Ctr Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027810500",
    "address": "Hunts Pt",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005150061",
    "address": "118-38 Conover St",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3012740001",
    "address": "1579 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4043010001",
    "address": "26-02 Ulmer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000360018",
    "address": "Pier 11",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032470002",
    "address": "29 West Kingsbridge Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3002450029",
    "address": "360 Furman St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02177-0228",
    "address": "1326 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02144-0029",
    "address": "611 West 177 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008460040",
    "address": "5720 4th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3008460035",
    "address": "5702 4 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030090025",
    "address": "1563 Boone Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029340023",
    "address": "1360 Clinton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3023280015",
    "address": "180 North 7th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3051707501",
    "address": "1084 Rogers Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-02236-0001",
    "address": "100 Merrill Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01214-0010",
    "address": "157 West 83rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02149-0011",
    "address": "2469-77 Amsterdam Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006180044",
    "address": "209 West 13th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050830050",
    "address": "100 Lenox Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2038340035",
    "address": "1380 Parker",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3036680001",
    "address": "50 Sheffield Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02215-0089",
    "address": "230 W 230th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002390098",
    "address": "30-46 NORTHERN BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3079320256",
    "address": "5601 FOSTER AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3030050001",
    "address": "117 Grattan St",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02345-0022",
    "address": "383 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023450018; 2023450022",
    "address": "383 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013730160",
    "address": "22 North Loop Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10217-0048",
    "address": "16823 Douglas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3038750050",
    "address": "375 DE WITT AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018840048",
    "address": "378 Flushing Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030560230;3030560200;3030560240",
    "address": "333 Johnson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023720001",
    "address": "65 Ainslie St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02144-0027",
    "address": "609 W 177th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02174-0224",
    "address": "14 Thayer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02174-0217",
    "address": "24 Thayer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02174-0224;1-02174-0217",
    "address": "14-24 Thayer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01163-0023",
    "address": "550 Prospect Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074230011",
    "address": "2425 Haring St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02037-0011",
    "address": "44 MACOMBS PLACE",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3083437501",
    "address": "1109-1125 E 73rd Street/1110-1128 Bergen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02374-0038",
    "address": "408-410 East 152nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3/05232/0029",
    "address": "1119 Foster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05464-0024",
    "address": "1158 Mcdonald Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012470057",
    "address": "137 Riverside Dr.",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020500136",
    "address": "691 St. Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021800015",
    "address": "730 West 183rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014590022",
    "address": "429 E 64th; 430 E 65th",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014590001",
    "address": "401,403,409 E 64th; 402,404, 408 E 65th;",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014590010",
    "address": "411,415,417,419,421,423 E64th",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018397502",
    "address": "410 Tompkins Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-00062-0056",
    "address": "620 Richmond Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028350016",
    "address": "1515 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4051010071",
    "address": "132-17 Maple Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04452-0423",
    "address": "516 Schroeders Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006657501",
    "address": "36-20 Steinway Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3013850028",
    "address": "1482 St. Johns Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05024-7501",
    "address": "144-77 Roosevelt Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024630015",
    "address": "374 South 5th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023097502",
    "address": "56 North 9 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013730030",
    "address": "508-536 Roosevelt Landings",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-00231-0017",
    "address": "41 Clark Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012410001",
    "address": "680 West End Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021800406",
    "address": "660 Fort Washington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008300037",
    "address": "250 5th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-01495-0013",
    "address": "930 Halsey Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04649-0001",
    "address": "275 East 94th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3039710019",
    "address": "315 Linwood Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3012400049",
    "address": "827 Sterling Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00086-0001;4-00086-7501",
    "address": "22-44 Jackson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5030030082",
    "address": "20-30 Merle Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02031-0038",
    "address": "210 West 146th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02051-0066",
    "address": "211 Edgecombe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01769-0011",
    "address": "666 Willoughby Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01704-0018",
    "address": "32-24 111th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4060190108",
    "address": "216-50 28 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2043520010",
    "address": "2316 Wallace Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00877-0060",
    "address": "134 East 22nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00858-0078",
    "address": "261 Fifth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00154-0005",
    "address": "356 Fulton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00275-7501",
    "address": "31-11 Thomson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01018-0002",
    "address": "25-20 Brooklyn Queens Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018900061",
    "address": "895 West End Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3056310001",
    "address": "4813 9th Ave/910 48 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04837-0027",
    "address": "350 Clarkson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08341-0118;3-08341-0120;3-08341-0121;3-08341-0113;3-08341-0125;3-08341-0100",
    "address": "1054 Bergen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08341-0120",
    "address": "1086 BERGEN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-08341-0125",
    "address": "1070-80 Bergen Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-08341-0113",
    "address": "1073-83 East 73rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-08341-0100",
    "address": "1089-1099 East 73rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-04805-0001",
    "address": "1880 Bartow Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09991-0001",
    "address": "138-54 94th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05244-0001",
    "address": "2301 Tillotson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00223-0001",
    "address": "38-01 47th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10319-0001",
    "address": "179-36 Jamaica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06947-0600",
    "address": "2990 Cropsey Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10352-0108",
    "address": "186-02 Jamaica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00392-0010",
    "address": "39-25 21st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03951-0042",
    "address": "2887 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05109-0025",
    "address": "2207 Albemarle Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03719-0001",
    "address": "2049 Pitkin Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04014-0001",
    "address": "1235 East Tremont Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01125-0040",
    "address": "1050 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02991-0052",
    "address": "1816 Boston Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09330-0018",
    "address": "87-40 121st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06992-0120",
    "address": "3068 Cropsey Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03264-0001",
    "address": "2880 Exterior Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01618-0015",
    "address": "552 Van Buren St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00120-0075",
    "address": "33-24 Woodside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00979-0018",
    "address": "163 6th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-08668-0118",
    "address": "251-63 Jericho Turnpike",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09286-0001",
    "address": "98-34 Jamaica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00768-0025",
    "address": "2225 46th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-02645-0001",
    "address": "266 Wild Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03119-0037",
    "address": "2136 Crotona Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06437-0021",
    "address": "195 Bay 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01957-7501",
    "address": "421 Adelphi Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01969-7501",
    "address": "319-357 Grand Avenue / 151-157 Gates Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03865-7501",
    "address": "180 New Lots Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03068-0069",
    "address": "600 East 179th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06715-0037",
    "address": "147-04 Union Turnpike",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01081-7503",
    "address": "540 West 53rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02602-0125;4-02602-0115",
    "address": "57-65 48th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01531-7501",
    "address": "205 East 85th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05066-7506",
    "address": "131-03 40 Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00702-7502",
    "address": "15 Hudson Yards",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04660-7501",
    "address": "900 Lenox Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-15738-0033",
    "address": "3141 Healy Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3086650547",
    "address": "2911 Brighton 5th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-00172-7501",
    "address": "50 Nevins Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00071-0001",
    "address": "2100 49th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00710-0001",
    "address": "4000-4014 1st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00691-0001",
    "address": "607 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00679-0001",
    "address": "551 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00683-0001",
    "address": "892 3rd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02944-0001",
    "address": "1811 Crotona Ave, 601, 611, and 615 Crotona Park North",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4101560014",
    "address": "166-36 Jamaica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03642-0001",
    "address": "9829 Ditmas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02821-0032",
    "address": "1560 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03304-0030",
    "address": "2700 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03197-0001",
    "address": "2280 Grand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03258-0222",
    "address": "3451 Giles Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02453-0007",
    "address": "1230 Sheridan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02799-0045",
    "address": "1755 Clay Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02830-0021",
    "address": "1348 Sheridan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02831-0061",
    "address": "1365 Sheridan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02833-0006",
    "address": "1414 Wythe Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03146-0016",
    "address": "2330 Valentine Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03282-0001",
    "address": "2630 Marion Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03347-0036",
    "address": "308 East 209th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00590-0021",
    "address": "29-07 31st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004840009",
    "address": "525 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1011447502",
    "address": "260 Columbus Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00529-0055",
    "address": "27-31 Bleecker Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01561-0047",
    "address": "1570 First Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-03472-0014",
    "address": "500 Seaview Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05374-0038",
    "address": "144-80 Sanford Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-00620-0100",
    "address": "1 Campus Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000400001",
    "address": "68 Jay Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000290008",
    "address": "140 Plymouth Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000290016",
    "address": "155 Water Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000320055",
    "address": "255 Water Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04831-0048",
    "address": "655 E 228th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01545-0039",
    "address": "320 E 83rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04994-0041",
    "address": "4206 Carpenter Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030167502",
    "address": "1926 Longfellow Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3081490001",
    "address": "101-10 Foster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05019-0101",
    "address": "136-39 41st ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01829-0038",
    "address": "214 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01677-0014",
    "address": "335 East 105th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01471-0012",
    "address": "37-16 84th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033560206",
    "address": "3545 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01197-0052",
    "address": "40 West 84th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074650052",
    "address": "3025 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087110015",
    "address": "2906 Brighton 12th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067687501",
    "address": "1685-1693 East 21st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3083747505",
    "address": "1930-1970 Bergen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074627501",
    "address": "2615 East 17th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03237-0108",
    "address": "2629 Sedgwick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3013520080",
    "address": "180 TROY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003230001",
    "address": "72 COLUMBIA STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022710001;2022810010;2022820057;2025680012",
    "address": "443 EAST 137TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022710020;2022810010;2025680012",
    "address": "427 SAINT ANNS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022720005;2022720038;2022870135;2022910023;2022910050",
    "address": "480 EAST 143RD STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022720005;2022720038;2022910023",
    "address": "521 EAST 146TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2038860002",
    "address": "1455 HARROD AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2038660031;2038680033",
    "address": "1350 MANOR AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3031290001",
    "address": "811 FLUSHING AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007240010",
    "address": "436 WEST 27TH DRIVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2035910001;2036330001;2035150001;2035510001",
    "address": "865 NOBLE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018360001;1018550001",
    "address": "825 COLUMBUS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020160060;1020370011",
    "address": "210Q WEST 153RD STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3030980001",
    "address": "131 MOORE STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016620001;1016620016;1016840001;1016400001;1016400021",
    "address": "1581 PARK AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3013440175",
    "address": "447 KINGSBOROUGH 4TH WALK",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002560001;1002580001",
    "address": "45 RUTGERS STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002560014",
    "address": "282 CHERRY STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016050024;1016080023;1016100023;1016260001;1016260021;1016470001;1016490001;1016520001",
    "address": "110 EAST 99TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022630019;2025480001",
    "address": "180 BROOK AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025480042",
    "address": "169 CYPRESS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029020036;2029110001",
    "address": "1420 WASHINGTON AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3073890001;3074080001",
    "address": "2241 BATCHELDER STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004700001;4004700100;4004700200;4004650001;4004650100",
    "address": "40-01 12TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005380001;3005330001;3005570001",
    "address": "604 CLINTON STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003620010;1003670001;1003620001;1003560001;1003230001",
    "address": "152 AVENUE D",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3015970001;3015980001;3016010024",
    "address": "153 MARCUS GARVEY BOULEVARD",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3015950001;3015950024",
    "address": "93 LEWIS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4101250033;4101460051",
    "address": "106-24 159TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037600001;3037770001;3037940001",
    "address": "414 SUTTER AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5001960001",
    "address": "820 HENDERSON AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3020400001;3020410001",
    "address": "131 CUMBERLAND WALK",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037270001;3037450001;3035070001;3037090001",
    "address": "180 POWELL STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037800001;3037970001;3037940001",
    "address": "430 DUMONT AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022710001;2022710020;2022810010;2025680012;2022820057",
    "address": "443 EAST 137TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01019-0046",
    "address": "2610 Brooklyn Queens Expwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02505-0030",
    "address": "1065 Jerome Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00511-0028",
    "address": "42 Richards Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3021427501",
    "address": "302-312 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00379-0027",
    "address": "444 East 10th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02387-0001",
    "address": "3350 Park Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2042510001",
    "address": "2955 East 196th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004120001",
    "address": "22-09 Queens Plaza North",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008047501",
    "address": "150 52nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014380044",
    "address": "304 East 64th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010720021",
    "address": "515 West 43rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021347502",
    "address": "779 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002300042",
    "address": "5 Mercer St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013820049",
    "address": "809 Madison Ave, AKA 30 E 68th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2046490021",
    "address": "3750 Bronx blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007010024",
    "address": "517 West 29th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002140001",
    "address": "53 Beach Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4003920015",
    "address": "21-24 39 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007180043",
    "address": "4112 4th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4015807502",
    "address": "46-06 88th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02997-0042",
    "address": "1675 Bryant Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02062-0041",
    "address": "412 West 148th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3065710023",
    "address": "1340 East 9th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2040080034",
    "address": "1185 Lebanon Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01221-0007",
    "address": "111 W 90th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04789-0081",
    "address": "145-15 33rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03304-0001",
    "address": "211 E Kingsbridge Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02246-0055",
    "address": "246 Dyckman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00790-0011",
    "address": "144 West 15th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03005-0001; 3-03093-0014",
    "address": "117 Grattan Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03014-7502",
    "address": "1560 Boone Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02653-0001",
    "address": "787 E 149th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3052220082",
    "address": "490 E 23rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2045690020",
    "address": "3040 Cruger Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4001890025",
    "address": "43-08 41 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03226-0053",
    "address": "2411 Webb Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-03236-0170",
    "address": "2425 Sedgwick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-03716-0001",
    "address": "1569 Bruckner Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01764-0001",
    "address": "2289-2311 5th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-016131-0001",
    "address": "8800 SHORE FRONT PKWY",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4089040007",
    "address": "7514 Jamaica Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023720032",
    "address": "3485-91 3rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05776-0632",
    "address": "5935 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005630019",
    "address": "99 University Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005620014",
    "address": "60 East 11 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01994-0038",
    "address": "524 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03304-0061",
    "address": "2685 Valentine Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032580120",
    "address": "3470 Fort Independence Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032400028",
    "address": "2724 Heath Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021610103",
    "address": "569 West 192nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02392-0066",
    "address": "1112 Brook Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01252-0060",
    "address": "306 West 94th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02308-7501",
    "address": "20 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00580-7502",
    "address": "77 Charlton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01491-0021",
    "address": "1045 Madison Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02075-0053",
    "address": "550 West 144th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06735-0080",
    "address": "1277 East 14th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01543-7503",
    "address": "301 East 80thStreet",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006120130",
    "address": "1 Beard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5017600001",
    "address": "586 Gulf Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01459-0001",
    "address": "35-11 85th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00830-0046",
    "address": "2 West 29th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00884-0001",
    "address": "407 Park Avenue South",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02392-0008",
    "address": "255 Berry St- 130 Grand St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00239-0026",
    "address": "30-12 41st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04972-7502",
    "address": "37-12 Prince Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-03154-0018",
    "address": "142 Noll Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07369-0027",
    "address": "2171 Braggs St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07370-0021",
    "address": "3105 Avenue V",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01319-0034",
    "address": "234 East 46th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00869-0020",
    "address": "271 Madison Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02992-0043",
    "address": "109 Ingraham Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4026110141;4026110241",
    "address": "52-02 - 52-08 Grand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4003120309;4003120315",
    "address": "38-42 - 39-14 Review Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03354-0013",
    "address": "300 Wyckoff Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02872-0029",
    "address": "1419 Jesup Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02327-0072",
    "address": "373 E 148 ST.",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02611-0136",
    "address": "51-18 Grand Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-11434-0100",
    "address": "151-25 88th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4083930001",
    "address": "60-15 Little Neck Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00990-0269",
    "address": "42 Second Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00822-0062",
    "address": "38 W 21st St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03010-0004",
    "address": "1670 Longfellow Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01553-0028",
    "address": "40-94 Denman St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02170-0450",
    "address": "10 fairview ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03204-0065",
    "address": "2501 Davidson Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006150036",
    "address": "87 Greenwich Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02546-0052",
    "address": "656 East 133rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3053240001",
    "address": "333 McDonald Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01565-7501",
    "address": "420 E 86th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03335-0008",
    "address": "80-15 Grenfell Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4014230071",
    "address": "32-15/32-25 93 street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4015640034",
    "address": "93-35 Lamont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3053250003",
    "address": "210 Caton Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5005930001",
    "address": "800 Victory Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021790199",
    "address": "165 Pinehurst Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057030183",
    "address": "3044 Kingsbridge ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5052440025",
    "address": "110 Nelson ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5024507515",
    "address": "65 Elmwood Park dr",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1015090064",
    "address": "108 E 81 st",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4030977504",
    "address": "65-04 Booth st",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3072940049",
    "address": "1985 e 15 st",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008290022",
    "address": "1165 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007880025",
    "address": "129 51st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021700361",
    "address": "30 Fairview ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4092470001",
    "address": "125-04 84th rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3081170026",
    "address": "789 e 91 st",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3077250001",
    "address": "4105 ave H",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023570025",
    "address": "67 Metropolitan ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2045280007",
    "address": "2700 Wilson ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006380013",
    "address": "3525 34th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3049510006",
    "address": "3420 CLARENDON RD",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022300027",
    "address": "509 W 212 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021580047",
    "address": "470 Audubon ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3023340005",
    "address": "86 N 6th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5001860054",
    "address": "60 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028720025",
    "address": "64 Jesup pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4036080240",
    "address": "6625 Traffic ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4025760001",
    "address": "5665 Rust st",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3009547501",
    "address": "841 Union st",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021720030",
    "address": "4640 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5021720071",
    "address": "3511 Victory blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020770050",
    "address": "540 West 146th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1008330040",
    "address": "304 5th ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005200029",
    "address": "185 W Houston St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013030045",
    "address": "146 E 49th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002020023",
    "address": "48-21 40th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4003120089",
    "address": "38-20 Review Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4028600016",
    "address": "87-28 58th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1004250014",
    "address": "209 bowery",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020470025",
    "address": "303 West 154th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4150110006",
    "address": "145-20 157th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3048370065",
    "address": "780 New York Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4012820185",
    "address": "37-06 72nd st",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029740001",
    "address": "134 Morgan ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1012250055",
    "address": "160 West 95th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002880037",
    "address": "31-30 hunters point ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030277501",
    "address": "4215 Park Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103430100",
    "address": "106-10 Dunkirk st",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027650198",
    "address": "670 Barretto st",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066170045",
    "address": "1938 Coney Island Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4036670578; 4036670576",
    "address": "66-35 Otto Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020620014",
    "address": "400 Convent Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3073520039",
    "address": "2630 Ocean Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4026110130",
    "address": "5000 Grand Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2040830013",
    "address": "1525 Blondell Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2049930001",
    "address": "613 East 233 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033370035",
    "address": "3348 Rochambeau Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039920032",
    "address": "1601 Seddon Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033230050",
    "address": "3230 Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018057502",
    "address": "418 Lexington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3056500034",
    "address": "5000 15th Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032530255",
    "address": "2875 Sedgwick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05010-7505",
    "address": "138-12 Northern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029290057",
    "address": "1181 GRAND ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018840040",
    "address": "33 Little Nassau St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04067-0001",
    "address": "114-04 14th Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022457504",
    "address": "70 Lorimer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014550005",
    "address": "405 E 60 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028260032",
    "address": "1815 Morris Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00612-0057",
    "address": "32-52 33 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-02113-0034",
    "address": "99-60 64 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01526-0021",
    "address": "1543 2 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02171-0066",
    "address": "1 Bogardus Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-01315-0078",
    "address": "41-45 52nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-02461-0001",
    "address": "910 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-01566-0021",
    "address": "41-40 Denman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-01490-0053",
    "address": "40-11 79th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4021030001",
    "address": "65-10 99 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4021020001",
    "address": "64-34 99 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031140067",
    "address": "2363 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4007320047",
    "address": "24-30 47th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2022780070",
    "address": "101 BRUCKNER BOULEVARD",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00827-0012",
    "address": "41 West 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005690024",
    "address": "88 University Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-02563-0040",
    "address": "753 East 134th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00639-0132",
    "address": "164 20th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01997-0003",
    "address": "35 Claver Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01554-0016",
    "address": "1495 Herkimer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00410-0025",
    "address": "40-08 22nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02127-0027",
    "address": "10236 64th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00649-0001",
    "address": "725 4th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02085-0001",
    "address": "190 Willoughby Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00736-0013",
    "address": "222 44th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01141-0076",
    "address": "801 Bergen Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-12322-0001",
    "address": "166-01 Linden Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06831-7502",
    "address": "158-15 Union Turnpike",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02350-0034",
    "address": "495 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05055-7502",
    "address": "77 Clarkson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09121-0024",
    "address": "103-39 98th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04145-0001",
    "address": "3325 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01877-0044",
    "address": "35 Ryerson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03244-0120;2-03244-0125",
    "address": "301-305 West Fordham Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03136-0101",
    "address": "2057 Boston Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10219-0287",
    "address": "175-41 Liberty Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02460-0001",
    "address": "900 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02472-0034",
    "address": "1125 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01460-0005",
    "address": "411 East 65th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01227-0043",
    "address": "214 West 80th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06605-7502",
    "address": "1502 West 1st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01345-0041",
    "address": "320 East 53rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00078-7502",
    "address": "21-30 44th Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01076-7502",
    "address": "547 West 47th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01500-0054",
    "address": "1228 Madison Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01412-0025",
    "address": "159 East 77th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00164-0017",
    "address": "62 Mulberry Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02050-0140",
    "address": "673 Saint Nicholas Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02427-0047",
    "address": "1227 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02076-0053",
    "address": "532 West 145th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02850-0040",
    "address": "1770 Townsend Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-00138-0258",
    "address": "91 Davis Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03330-7501",
    "address": "3084 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03943-0001",
    "address": "1500 Unionport Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03937-0085",
    "address": "1900 Archer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06790-0020",
    "address": "158-29 Jewel Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03064-0100",
    "address": "4400 3rd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01136-0084",
    "address": "491 Bergen Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00042-0036",
    "address": "90 Maiden Lane",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05785-0028",
    "address": "762-770 60th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01304-0049",
    "address": "40-12/16 73rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02611-0452;4-02611-0465",
    "address": "4825 A&B Metropolitan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03531-0028",
    "address": "26-32 Sutter Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02215-0555",
    "address": "58 Marble Hill Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00483-7502",
    "address": "56 Crosby Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03294-0042",
    "address": "55 Goodwin Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03357-7501",
    "address": "951 Madison Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03748-0047",
    "address": "471 Sutter Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02458-0006",
    "address": "700 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07273-0025",
    "address": "2930 West 5th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02900-0020",
    "address": "4149-4151 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09337-0019",
    "address": "87-28 130th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01252-0041",
    "address": "317 West 93rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012520044;1012520041",
    "address": "309 West 93rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04273-0040",
    "address": "128-28 25th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00265-0010",
    "address": "170 Joralemon Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02382-7502",
    "address": "227 Grand Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00146-0053",
    "address": "523 Fulton St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002910015",
    "address": "49-49 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02033-0001",
    "address": "40 Vanderbilt Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01756-0030",
    "address": "53 East 131st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01756-0039",
    "address": "50-58 East 132nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02065-0026",
    "address": "801 Saint Nicholas Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01756-0030;1-01756-0039",
    "address": "50-58 East 132nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05052-0002",
    "address": "1 Parade Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05052-0011",
    "address": "121 Parkside Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05870-0037",
    "address": "6902 Ridge Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032490006",
    "address": "2766 university avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031630021",
    "address": "2295 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032180020",
    "address": "2296 Andrews Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030790022",
    "address": "2008 Hughes Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4005790070",
    "address": "31-28 29th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02573-0025",
    "address": "50-02 55th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03812-0001",
    "address": "2109 Gleason Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02472-0400",
    "address": "99 Commercial St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02319-0055",
    "address": "200-202 East 135th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07247-0105",
    "address": "2964 Shell Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01579-0005",
    "address": "505 East 82nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02076-0046",
    "address": "520 West 45th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04426-0017",
    "address": "2440 Olinville Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02242-0029",
    "address": "639 West 207th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3056170038;3056170043",
    "address": "4502 14 AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01273-0020",
    "address": "1042 Union Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01273-0023",
    "address": "1048 Union Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05761-0444",
    "address": "3425 Kingsbridge Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05542-0041",
    "address": "2550 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04452-0510",
    "address": "395 Gateway Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00341-0070",
    "address": "131 Broome Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03002-0020",
    "address": "1700 Bryant Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02522-7501",
    "address": "149 Huron Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01298-0045",
    "address": "144 East 44 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00098-0022",
    "address": "47-61 Pearson Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018327502",
    "address": "65 W 96th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02277-0010",
    "address": "120 Bruckner Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00704-0012",
    "address": "34-20 45th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01909-0007",
    "address": "157 West 124th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16153-0028",
    "address": "97-01 Beach Channel Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01773-0011",
    "address": "123 East 124th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09418-0027",
    "address": "101-57 100th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-08249-0040",
    "address": "49-10 Little Neck Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (22)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03319-0056",
    "address": "2865 Creston Avenue AKA 10 Minerva Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01541-0001",
    "address": "205 East 95th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850037",
    "address": "508 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900029",
    "address": "39 Claremont Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900050",
    "address": "460 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900044",
    "address": "464 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850043",
    "address": "520 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018860001",
    "address": "1116 Amsterdam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850061",
    "address": "566 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019610001",
    "address": "411 West 116th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019730001",
    "address": "1160 Amsterdam Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019610057",
    "address": "410 West 118th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019610039",
    "address": "420 West 118th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850040",
    "address": "514 West 114th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900022",
    "address": "29 Claremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900025",
    "address": "35 Claremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018670054",
    "address": "403 West 115 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018670064",
    "address": "404 West 116 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018670070",
    "address": "430 West 116 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019610037",
    "address": "1161 Amsterdam Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02629-7501",
    "address": "231 Norman Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021230070",
    "address": "503-509 W 166th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1021360056",
    "address": "630 W 160th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02951-0057",
    "address": "752 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00331-7501",
    "address": "492 Henry Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-06919-0001",
    "address": "2475-2483 West 16th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01072-0001",
    "address": "2201 95 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05312-0032",
    "address": "13 Church Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16124-0033",
    "address": "90-01 Beach Channel Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3051270066",
    "address": "2337 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10343-0319",
    "address": "105-15 180th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03826-0021",
    "address": "720 Livonia Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02698-7501",
    "address": "49-63 Engert Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00620-7501",
    "address": "25-01 32nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03177-0004",
    "address": "9 Wyckoff Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008610047",
    "address": "44 East 32nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2032520052",
    "address": "3965-3975 Sedgwick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032520143",
    "address": "74 Van Cortlandt Park S",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3020920026",
    "address": "209 CLERMONT AVE.",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3009670001",
    "address": "153 2nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08134-0001",
    "address": "10101 Foster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00215-0009",
    "address": "41-43 38th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02122-0004",
    "address": "357 Clermont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08591-0150",
    "address": "2859 Flatbush Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02669-0009",
    "address": "976 Tinton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03667-0023",
    "address": "68-02 Metropolitan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-15619-0028",
    "address": "12-14 Heyson Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02575-0170",
    "address": "4925 Maspeth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02594-0005",
    "address": "890 East 135th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02856-0011",
    "address": "1342 Inwood Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02575-0018",
    "address": "57-27 49th Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00115-0249",
    "address": "47-30 Dutch Kills St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02342-0001",
    "address": "80 North 5th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05615-7507",
    "address": "4515 New Utrecht Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02218-0005",
    "address": "61-63 Post Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01715-0043",
    "address": "18 Spencer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00474-0033",
    "address": "477 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02483-0068",
    "address": "85 East 158th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07593-0051",
    "address": "2294 Nostrand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01379-0068",
    "address": "1451 Saint Johns Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09525-0040",
    "address": "102-07 Rockaway Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-00087-0009",
    "address": "90 Sands Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01062-0019",
    "address": "410 WEST 53RD STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1020870025",
    "address": "603 West 138th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021350017",
    "address": "845 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02841-0025",
    "address": "35 Marcy Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01387-0029",
    "address": "1630 St. John's Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05206-0041",
    "address": "1001 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01158-7505",
    "address": "170 West End Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050880021",
    "address": "200 Linden Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3010320025",
    "address": "140 13th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2042930010",
    "address": "2080-2090 Barnes Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011950048",
    "address": "32 West 82nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3011580061",
    "address": "225 PARK PLACE",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024580090",
    "address": "800 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01509-0051",
    "address": "140 East 81st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06083-0038",
    "address": "9102-08 Colonial Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1009237501",
    "address": "301 1st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103430047",
    "address": "182-20 Liberty Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01945-0001",
    "address": "40 Morningside Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021550075;1021550078",
    "address": "524 West 184 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03311-0040",
    "address": "3188 Villa Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01379-0026",
    "address": "37 East 64th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008410080",
    "address": "54 W 40th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-06119-0013",
    "address": "214-11 35th Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00424-7502",
    "address": "42-22 Crescent Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02117-0001",
    "address": "99-19 66 Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00904-9024",
    "address": "401 2nd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03818-7501",
    "address": "453 HINSDALE ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3057120006",
    "address": "1315 60 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008610027",
    "address": "31 East 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02051-0054",
    "address": "680 St Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-08274-0146",
    "address": "54-27 Little Neck Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028550020",
    "address": "8 West 169th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07253-0001",
    "address": "495 NEPTUNE AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-07250-0001",
    "address": "525 NEPTUNE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2039377501",
    "address": "2000 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002027501",
    "address": "50 Bayard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1016220005",
    "address": "7 East 116th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1018240055",
    "address": "92 St Nicholas Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5007520001",
    "address": "800 Manor Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3037360018",
    "address": "2042 PITKIN AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2040420236",
    "address": "2265 East Tremont Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3035210022",
    "address": "464 ROCKAWAY AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022647522",
    "address": "577 Flushing Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06811-7502",
    "address": "153-53 77th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06811-7501",
    "address": "153-52 76th Rd Fresh Meadows NY 11366",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2052930001",
    "address": "2505 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02878-0156",
    "address": "1725 Andrews Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039297501",
    "address": "2000 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039387501",
    "address": "2000 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039437501",
    "address": "2000 East Tremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00561-0001",
    "address": "29 East 9th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00513-0023",
    "address": "165 Mercer Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04590-0051",
    "address": "794 MIDWOOD ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00573-0043",
    "address": "24 Fifth Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-08178-0008",
    "address": "241-20 Northern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00030-7502",
    "address": "5-43 48th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01892-0006",
    "address": "315 West 106 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01226-7502",
    "address": "175 West 95 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00501-0028",
    "address": "101 Wooster Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032630050",
    "address": "140 Van Cortlandt Avenue West",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00865-0024",
    "address": "35 East 35th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012520060",
    "address": "306 WEST 94 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-02641-0030",
    "address": "585 Wales Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029250001",
    "address": "1015 Grand St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4034120047",
    "address": "1710 Flushing Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3010960055",
    "address": "429 12th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039200005",
    "address": "1535 Taylor Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028390014",
    "address": "20 East Clarke Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03646-0001",
    "address": "935 Bronx river Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01209-7502",
    "address": "356-360 Central Park West",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00231-0030",
    "address": "60 PINEAPPLE STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000700001",
    "address": "21-01 51st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1007850067",
    "address": "242-252 West 36th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2028670060",
    "address": "1700 Harrison Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031120025",
    "address": "770 Garden Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037760066",
    "address": "1225 Stratford Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2032500121",
    "address": "2865 University Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3066007501",
    "address": "1569 W 7th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010180006",
    "address": "235 West 46th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4023430001",
    "address": "58-51 52 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3075930051",
    "address": "2306-2316 Nostrand Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057540005",
    "address": "3214 KINGSBRIDGE AVE.",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01483-0003",
    "address": "75 Ralph Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01387-0021",
    "address": "31 East 72 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3036770015",
    "address": "163 Sackman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00846-0048",
    "address": "21-38 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01861-0119; 3-01861-0020",
    "address": "1328 Fulton St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017477507",
    "address": "569 MARCY AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08665-7502",
    "address": "2964 Brighton 6 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00308-0016",
    "address": "59 Orchard St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000840023",
    "address": "45-55 Pearson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03179-0052",
    "address": "2075 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03111-0009",
    "address": "814 East 181st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00815-0020",
    "address": "114 West 40th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4025670150",
    "address": "5601 55 AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08470-0050",
    "address": "2567 Flatbrush Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014980007",
    "address": "7 East 86th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006997504",
    "address": "527 West 27th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01379-0019",
    "address": "1470 Sterling Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058890014",
    "address": "138 71st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058890058",
    "address": "145 72nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023710023",
    "address": "482 East 167 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3052890083",
    "address": "1021 38 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3056847503",
    "address": "5501 New Utrecht Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002107501",
    "address": "39 Lispenard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018240001",
    "address": "833 MARCY AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01908-0060",
    "address": "154 West 124th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01557-0052",
    "address": "1832 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00776-0012",
    "address": "241 West 26th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00544-0005",
    "address": "403 Lafayette Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02120-0018",
    "address": "528 West 162nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03273-0114",
    "address": "2846 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00600-0029",
    "address": "575 Washington Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01861-0037",
    "address": "102 West 107th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01214-0014",
    "address": "147 West 83rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030360022",
    "address": "4370 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015270020",
    "address": "241 East 81st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03061-0003",
    "address": "4268 3rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3076810010",
    "address": "2705-2721 Kings Highway",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1017750028",
    "address": "155 E 126th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3075480024",
    "address": "1249 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3075480015",
    "address": "1271 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024740010",
    "address": "828 Gerard Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024740015",
    "address": "825 Walton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074220801",
    "address": "2702 Ave X",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2044240022",
    "address": "2440 Bronx Park East",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3000317502",
    "address": "223 WATER ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00748-0001",
    "address": "321 West 24th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00749-0001",
    "address": "365 West 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00751-0001",
    "address": "330 West 28th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00752-0001",
    "address": "365 West 28th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00747-0001",
    "address": "309 West 23rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002310037",
    "address": "447 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03223-0034",
    "address": "120 West 183rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2039150023",
    "address": "1491 ST LAWRENCE AVENUE10460",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07124-7501",
    "address": "71 Village RD N",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066810399",
    "address": "1800 Ocean Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (25)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-12182-0080",
    "address": "160-60 Claude Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030290011",
    "address": "2036 Webster Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066950048",
    "address": "1249 Coney Island Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03323-0001",
    "address": "93 Linden Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054640036",
    "address": "1200 McDonald Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2036470030",
    "address": "1430 Bruckner Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2049530124",
    "address": "4139 Boston Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3046200047",
    "address": "651 Utica Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006300061",
    "address": "629 3rd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3053020021",
    "address": "3491 Fort Hamilton Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067330040",
    "address": "1321 Avenue M",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06666-0037",
    "address": "911 Kings Highway",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02896-0001",
    "address": "380 Morgan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01445-0040",
    "address": "310 East 71st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1006280001",
    "address": "2 9th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008190056",
    "address": "18 West 18th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-00234-0059",
    "address": "128 Willow St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05185-7501",
    "address": "2108 Dorchester Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01121-0045",
    "address": "26 W 69th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3048377502",
    "address": "345 Lenox Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026040600",
    "address": "999 E 149th St 104",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02604-0270",
    "address": "1025 East 149th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103520071",
    "address": "18408 JAMAICA AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3045220031",
    "address": "557 WORTMAN AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03352-0069",
    "address": "3335 Decatur",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01721-7501",
    "address": "3-5 West 122nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03311-0051",
    "address": "3205 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03168-0061",
    "address": "2593 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03168-0001",
    "address": "105 East 192nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00775-0046",
    "address": "220 West 26th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02471-0001",
    "address": "111 East 164th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021570081",
    "address": "572 WEST 187 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4024600009",
    "address": "71-08 51st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3014550070",
    "address": "1709 ST MARKS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000850030",
    "address": "45-57 DAVIS ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03273-0001",
    "address": "463 East Fordham Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01967-7503",
    "address": "95 Lexington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01840-0033",
    "address": "446 Central Park West",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02698-7501",
    "address": "917 Westchester Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019950044",
    "address": "628 West 125th",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019950053",
    "address": "558 RIVERSIDE DRIVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3019337501",
    "address": "325 LAFAYETTE AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05129-0041",
    "address": "933 Rogers Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05129-0040",
    "address": "937 Rogers Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02763-0162",
    "address": "1291-1295 SPOFFORD AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02600-7501",
    "address": "869 East 147th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007350115",
    "address": "149 47 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00861-0066",
    "address": "16E 32St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3002500028",
    "address": "172 Montague Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1001710005",
    "address": "358 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006330024",
    "address": "145 19 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02050-0113",
    "address": "53 Hamilton Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06757-7505",
    "address": "1916 Ocean Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06523-0001",
    "address": "919 East 10th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01158-0120",
    "address": "56-15 Northern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02106-0009",
    "address": "41 Flatbush Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01154-0156",
    "address": "247 WEST 63rd STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01154-0206",
    "address": "242-248 WEST 64th STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01154-0160",
    "address": "239 WEST 63rd STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01154-0202",
    "address": "236-240 WEST 64th STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (19)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01154-0162",
    "address": "235 WEST 63rd STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00209-0034",
    "address": "31 Howard Street, 5th floor",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1018950023",
    "address": "600 West 113th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1022430289",
    "address": "534 West 218th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04226-0005",
    "address": "1502 Bassett Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018790018",
    "address": "219 West 107th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5001070017",
    "address": "1 Brighton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01602-0046",
    "address": "52 East 97th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06678-7501",
    "address": "412 Kings Highway",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06739-7503",
    "address": "1251 East 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07298-7503",
    "address": "2388 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022230015",
    "address": "782 Wythe Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3071040275",
    "address": "16 Sloan place",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04974-0051",
    "address": "135-27 38th ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014100026",
    "address": "163-175 East 75th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028670047",
    "address": "1711 DAVIDSON AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06494-0003",
    "address": "137-04 68th Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05893-7502",
    "address": "209-21 26th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00571-7501",
    "address": "23-22 30th Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02376-0101",
    "address": "52-54 65th Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06482-0100",
    "address": "68-22 138th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02470-7501",
    "address": "53 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03060-0075",
    "address": "91 Boerum St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03256-0156",
    "address": "2865 Kingsbridge Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16129-0001",
    "address": "150 Beach 77th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16128-0001",
    "address": "7400 Shore Front Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16175-0001",
    "address": "10200 Shore Front Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2057500500",
    "address": "2995 Independence Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018420053",
    "address": "60-62 West 107th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018420055",
    "address": "64 West 107th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5028460001",
    "address": "467 Tompkins Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029850017",
    "address": "1909 Daly Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00930-0041",
    "address": "330 E 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018960047",
    "address": "431 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900010",
    "address": "21 Claremont Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018810003",
    "address": "2828 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620038",
    "address": "435 West 119th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900013",
    "address": "25 Claremont Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620031",
    "address": "430 West 119th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620070",
    "address": "434 West 120th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900061",
    "address": "450 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018950055",
    "address": "601 West 113th",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900005",
    "address": "15 Claremont Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018840048",
    "address": "536 West 113th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620026",
    "address": "414-422 West 119th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019960023",
    "address": "615 W 129 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620011",
    "address": "415 West 118th",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020947503",
    "address": "3595 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620018",
    "address": "401 West 118 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019620013",
    "address": "405 West 118 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019900054",
    "address": "452 Riverside Dr",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850027",
    "address": "507 West 113 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018840021",
    "address": "511 West 112 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850024",
    "address": "511 West 113 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019760016",
    "address": "519 West 121 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018830018",
    "address": "521 West 111 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018840043",
    "address": "526 West 113 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018830014",
    "address": "529 West 111 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018840046",
    "address": "530 West 113 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018850015",
    "address": "535 West 113 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1018670009",
    "address": "411 W 114th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019870007",
    "address": "526 W 134th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2048260043",
    "address": "3960 Carpenter Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021750022",
    "address": "4700 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021750124",
    "address": "20 Dongan Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01484-0014",
    "address": "521 East 72nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01502-0012",
    "address": "17 E 90th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06401-0019",
    "address": "139-24 Booth Memorial Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05301-0001",
    "address": "3617 13th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016330061",
    "address": "120 East 106th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003900005",
    "address": "121 Avenue B",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005170011",
    "address": "155 Sullivan",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002180008",
    "address": "434 Greenwich St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020270024",
    "address": "211",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020360049",
    "address": "282 West 151st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021750136",
    "address": "71 Arden St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00128-0026",
    "address": "125 Barclay Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00697-0042",
    "address": "508 W. 26th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03812-0017",
    "address": "2124 Ellis Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03342-0051",
    "address": "315 E 206th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04320-0022",
    "address": "750 Pelham Pkwy S",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02768-0171",
    "address": "1201 Oak Point Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00446-0030",
    "address": "4401 11th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00642-0001",
    "address": "34-11 35th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01930-0001",
    "address": "325 Clinton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-02342-0001",
    "address": "58-25 52nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008227506",
    "address": "21 West 20th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005010012",
    "address": "435 West Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (10)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2049970001",
    "address": "773 East 233rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4093800001",
    "address": "102-20 Atlantic Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067847502",
    "address": "1737 E21st street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3004920001",
    "address": "633 Court Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021390210",
    "address": "50 Haven Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021390219",
    "address": "52 Haven Ave, 60 Haven Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03023-0015",
    "address": "300 East Fordham Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01432-0005",
    "address": "205 East 77 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-021760133",
    "address": "4251 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00054-7501",
    "address": "180 Front Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-07449-0030",
    "address": "2555 Batchelder St",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02861-0135",
    "address": "1822 Davidson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02867-0147",
    "address": "1789 Davidson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007800019",
    "address": "225 West 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008370030",
    "address": "9 West 35th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009960012",
    "address": "141 West 43rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007540063",
    "address": "340 West 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007580025",
    "address": "323 West 34th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01134-0001",
    "address": "155 West 65th",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02511-7501",
    "address": "61 Green St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01467-0018",
    "address": "425 East 72nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01488-0013",
    "address": "520 East 77th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01488-0045",
    "address": "510 East 77th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03850-0011; 2-03850-0001",
    "address": "2500 Newbold Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01831-0033",
    "address": "1912 Adam Clayton Powell Jr Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00019-0001",
    "address": "20 Jay St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03251-9450",
    "address": "3600 Paul Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02791-0049",
    "address": "5 TEN EYCK STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02436-0013",
    "address": "314 SOUTH 3RD STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012390110",
    "address": "2461 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031740018",
    "address": "2494 Morris Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037630003",
    "address": "313 POWELL STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4049490023",
    "address": "3338 FARRINGTON ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002200023",
    "address": "43-02 38TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02750-0055",
    "address": "58-30 63rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1013800061",
    "address": "8 East 66th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00832-0001",
    "address": "1239 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1000920010",
    "address": "57 Ann Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02624-0082",
    "address": "647 CAULDWELL AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021740073",
    "address": "140 Nagle Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5059000036",
    "address": "1527 arthur kill road",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000650020",
    "address": "11-40 Borden Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03193-0028",
    "address": "2059 Davidson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00529-0057",
    "address": "33 BLEECKER STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00930-0012",
    "address": "319 E. 24th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00929-0001",
    "address": "401 1ST AVE; 400 2ND AVE;",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00929-0001; 1-00930-0012",
    "address": "401 1ST AVE; 400 2ND AVE;319 E. 24th St; 311 E. 23RD ST; 333 E. 23RD ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-02633-0011",
    "address": "53-20 Flushing Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5021620140",
    "address": "1303 Travis Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-02744-7503",
    "address": "131-135 Jackson Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00856-7502",
    "address": "225 5th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-00900-7505",
    "address": "305 23rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-01777-0069",
    "address": "841 Dekalb Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4043180001",
    "address": "29-05 120th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2024570026",
    "address": "1225 Sheridan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09993-0003",
    "address": "144-06 94 Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3044270001",
    "address": "1011 ELTON ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08235-0342",
    "address": "945 E 108th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1019770023",
    "address": "509 West 122nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4049680024",
    "address": "36-14 Bud Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00892-0062",
    "address": "285 Lexington Avenue; 281 Lexington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02720-0093",
    "address": "755 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02720-0080",
    "address": "783 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3002080002",
    "address": "30 Columbia Heights",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3002040001",
    "address": "25 Columbia Heights",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008530002",
    "address": "One Madison Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04546-0012",
    "address": "2926 White Plains Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00315-0001",
    "address": "33-01 10th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02260-0014",
    "address": "50 Wallabout Street, Brooklyn",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00700-0038",
    "address": "980 4th Avenue, Brooklyn",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03154-0068",
    "address": "2538 VALENTINE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00602-0014",
    "address": "36-31 33rd street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00860-0061",
    "address": "28 East 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-04959-0018",
    "address": "13516 35th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00928-0009",
    "address": "321 East 22nd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00773-0056",
    "address": "220 West 24th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005967502",
    "address": "550 Washington Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3011477501",
    "address": "649 WASHINGTON AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02611-0362",
    "address": "52-01 Flushing Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01343-0031",
    "address": "1775 Dean Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00157-7501",
    "address": "11 hoyt street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4004900001",
    "address": "27-02 1 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03186-0076",
    "address": "2247 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3065797502",
    "address": "143 Avenue O",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3043410001",
    "address": "813 Williams Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1000970010",
    "address": "156 Beekman Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3036170001",
    "address": "507 Osborn Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-07602-0042",
    "address": "2002 Avenue J",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03321-7505",
    "address": "116-11 Curzon Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02098-0053",
    "address": "747 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02098-0013",
    "address": "740 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00832-0049",
    "address": "4 West 31st St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00699-7504",
    "address": "527 West 27th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00545-0026",
    "address": "740 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017520001",
    "address": "409 Willoughby Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-16113-7502",
    "address": "260 Beach 81st St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-01307-0001",
    "address": "155 Empire Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4094190049",
    "address": "10121 101ST ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3001610003",
    "address": "15 Hanover Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01483-7501",
    "address": "510 East 73rd St",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018630010",
    "address": "1428 FULTON ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3058717501",
    "address": "268 Bay Ridge Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3002210001",
    "address": "56 CRANBERRY ST HH",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3081560100",
    "address": "567 East 105th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5011610001",
    "address": "125 Lake Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03291-0035",
    "address": "2848 Bainbridge Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03324-0099",
    "address": "15-19 West Mosholu Parkway North",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067660086",
    "address": "1543 East 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4098087501",
    "address": "172-17 Jamaica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008797504",
    "address": "52A West 8th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3002790001",
    "address": "110 Boerum Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01347-0053",
    "address": "1634 Dean Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03015-0034",
    "address": "1725 W Farms Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02550-0066",
    "address": "601 E 137th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04593-0016",
    "address": "3240 Bronx Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103430015",
    "address": "180-50 Liberty Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02156-0048",
    "address": "2520 Amsterdam Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025700018",
    "address": "311 Bruckner Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4026110503",
    "address": "46-55 Metropolitan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008050039",
    "address": "115 West 29th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3017747501",
    "address": "627 Dekalb Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037700022",
    "address": "592 Sutter Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3047937502",
    "address": "523 - 531 Brooklyn Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3014290001",
    "address": "781 East New York Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026190001",
    "address": "842 ST ANNS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2055420041",
    "address": "2550 Bruckner Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002290011",
    "address": "47-42 37 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2048190026",
    "address": "3908 BRONX BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2049950074",
    "address": "680 E 235 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033100053",
    "address": "3045 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3070650001",
    "address": "3001 West 37th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00409-0001",
    "address": "22-19 41ST AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00800-0061",
    "address": "138 WEST 25TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02425-0030",
    "address": "1045 Webster Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1021187501",
    "address": "531 West 159 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1020650007",
    "address": "465 W 150th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2040030016",
    "address": "425 Devoe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00051-7502",
    "address": "98 Front Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01244-0001",
    "address": "70 Riverside Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3055900052",
    "address": "961 42nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-00861-0005",
    "address": "25-31 Astoria Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02463-0016",
    "address": "1173 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02186-7502",
    "address": "106 Ross Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00623-0100; 3-00623-0118",
    "address": "744 Clinton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03810-0375; 4-03810-0068",
    "address": "84-00 73rd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01717-7501",
    "address": "18 Warsoff Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002950001",
    "address": "29-05 Review Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.4)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3061337502",
    "address": "9917 Shore Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029470052",
    "address": "637 E 176 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-05003-7501",
    "address": "35-08 146th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010740049",
    "address": "536 West 46th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029000039",
    "address": "4109 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03039-0033",
    "address": "333 Scholes Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03886-7501",
    "address": "73-25 Woodhaven Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00811-0047",
    "address": "124 West 36th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033360055",
    "address": "3220 Steuben Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2041620041",
    "address": "1741 Pilgrim Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4035420070",
    "address": "56-03 COOPER AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-00432-0025",
    "address": "280 Nevins Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007170001",
    "address": "201 42nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03750-0001",
    "address": "251 Hinsdale Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00754-0058",
    "address": "251 53rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2036420001",
    "address": "880 Thieriot Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2036420030",
    "address": "820 Thieriot Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3/07690/7501",
    "address": "2910 Nostrand Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04340-0001",
    "address": "400 Dewitt Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01708-0001",
    "address": "41 Utica Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01702-0001",
    "address": "1754 Fulton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027680305",
    "address": "1265 Oak Point Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3009790014",
    "address": "167 Sixth Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029270125",
    "address": "7 REWE STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3012357501",
    "address": "906 Prospect Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01728-7501",
    "address": "24 West 131st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01718-7501",
    "address": "42 W 120 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03827-0142",
    "address": "1037 Zerega Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03551-0050",
    "address": "976 Cypress Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05050-0031",
    "address": "144-70 41st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-08401-0675",
    "address": "251-38 71st Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3066070034",
    "address": "2525 65 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01988-0001",
    "address": "3330 Broadway Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02574-0064",
    "address": "359 Wales Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3004480013",
    "address": "505 Carroll Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3006320004",
    "address": "75 19th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03008-0031",
    "address": "47 Thames Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07955-0017",
    "address": "1552-1590 Ralph Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03844-0016",
    "address": "2400 Halsey Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008310059",
    "address": "1214-1216 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4011137501",
    "address": "57-07 31st Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023400204",
    "address": "366 Canal Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023400208",
    "address": "373 Rider Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2023400209",
    "address": "375 Rider",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00656-0001",
    "address": "112 26th street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03195-0090",
    "address": "2165 Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03326-0134",
    "address": "30 E 208 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00837-0062",
    "address": "28 W 36th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03396-0001",
    "address": "501 East 234th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10107-0090",
    "address": "150-24 Beaver Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (22)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03117-0042",
    "address": "187 Cook St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00928-0017",
    "address": "333 East 22nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00215-0016",
    "address": "41-20 39 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-00325-0042",
    "address": "34-40 11th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00325-0015",
    "address": "34-19 10th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00325-0015;4-00325-0042",
    "address": "34-19 10th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032180035",
    "address": "2345 University Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00726-0001",
    "address": "47-07 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02116-7501",
    "address": "99-31 66th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02069-0008",
    "address": "79 St. Nicholas Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01792-0005",
    "address": "2495 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00827-0001",
    "address": "5622 1st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4134750016",
    "address": "145-68 228th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4134740012",
    "address": "145-43 226th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02600-0001",
    "address": "430 Southern Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3014297501",
    "address": "738 Lefferts Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008440013",
    "address": "122 57 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01581-0012",
    "address": "523 East 84th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08839-0053",
    "address": "2727 Knapp Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3022280011",
    "address": "306 Rutledge Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-10001-0001",
    "address": "95-04 149th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1015160028",
    "address": "169 E. 87th St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (0.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-04994-0051",
    "address": "34-20 Parsons Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1011710157",
    "address": "639 West 59th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3037340100",
    "address": "240 Alabama Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00754-0051",
    "address": "320 West 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00796-0001",
    "address": "165 W 20th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010200053",
    "address": "230 W 49th Steet",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009930022",
    "address": "114 W 41st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1005077503; 1005070034",
    "address": "260 Bowery",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-09375-0272",
    "address": "131-11 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00534-7502",
    "address": "14-33 31st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4026810001",
    "address": "58-30 Grand Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026060020;2026060002",
    "address": "1132 Oak Point Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02181-0001",
    "address": "75 Ross St",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2033170053",
    "address": "2683 MORRIS AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3/00292/0016",
    "address": "174 Pacific Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00916-0001",
    "address": "201 East 35th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-05012-0051",
    "address": "36-20 Parsons Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02952-0001",
    "address": "1250 Metropolitan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00636-0022",
    "address": "165 Christopher St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00170-7501",
    "address": "108 Leonard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-02681-0044",
    "address": "58-86 Grand Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074290016",
    "address": "2450 Knapp St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1007927505",
    "address": "114 West 17th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3001400160",
    "address": "333 Adams Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09815-0056",
    "address": "88-01 - 88-11 165th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08720-8005",
    "address": "90 Oceana Drive West",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02948-0040",
    "address": "756 EAST 175 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04109-0107",
    "address": "932 Jamaica Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030680006",
    "address": "1974 Lafontaine Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00256-0014",
    "address": "50-25 34th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03001-0016; 4-00410-0035",
    "address": "220 Ingraham Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01375-7501",
    "address": "40 East 61st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00860-0027",
    "address": "35 East 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00736-0023",
    "address": "250 44 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03016-7502",
    "address": "1926 Longfellow Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02031-0016",
    "address": "1 Carlton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005440047",
    "address": "32 Cooper Square",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3-07299-7502",
    "address": "2381 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00990-0050",
    "address": "65 9th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1001750029",
    "address": "373 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103360059",
    "address": "10820 180th st",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008600001",
    "address": "295 5th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00696-0058",
    "address": "550 West 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4/02602/0180",
    "address": "56-96 49th Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3044280001",
    "address": "1101 linwood street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3077310033",
    "address": "4710 Glenwood Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4038570300",
    "address": "76-02 woodhaven blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01211-0001",
    "address": "56-08 37 Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1014360003",
    "address": "1166 Second Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3018930002",
    "address": "103/105 Grand Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3072997504",
    "address": "2443 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-01030-0024",
    "address": "213 W 58th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04653-0049",
    "address": "3850-3856 Bronx Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00841-0089",
    "address": "80 West 40th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4001967501",
    "address": "47-35 41st Street, Suite 1",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01207-0016",
    "address": "33 W 93rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02472-0011",
    "address": "1075 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-02452-7503",
    "address": "145 Wellington Court",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2037730010",
    "address": "1210 Elder Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031340035",
    "address": "975 East 181 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-13411-0016",
    "address": "149-10 183 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00820-0012",
    "address": "132 54th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4006240018",
    "address": "31-59 34th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04388-0028",
    "address": "950 Georgia Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01969-0012",
    "address": "40 Convent Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1010090019",
    "address": "119 West 56th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01204-0008",
    "address": "1540 Atlantic Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-06783-0057",
    "address": "2145 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (10)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2-04800-0006",
    "address": "2875 Edson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01740-0009",
    "address": "58 West 143rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03700-0031",
    "address": "945 Zerega Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05807-0001",
    "address": "201 64th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-05965-0084",
    "address": "7 Arden Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02309-0017",
    "address": "70-80 N 9 St (128 Wythe Ave)",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02309-0015",
    "address": "64 N 9 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02309-0017; 3-02309-0015",
    "address": "128 Wythe Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05128-0029",
    "address": "2525 Tilden Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02606-0230",
    "address": "1120 Leggett Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-07187-0001",
    "address": "2911 Arthur Kill Rd",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03318-0011",
    "address": "2760 Jerome Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02600-0079",
    "address": "450 Timpson Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02829-0034",
    "address": "2010 Walton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02987-0006",
    "address": "505 Johnson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02139-0152",
    "address": "241 Ft Washington",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03515-0065",
    "address": "1600 Randall Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-07023-7501",
    "address": "2885 West 15th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5075840135",
    "address": "30 South Bridge Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03203-0016",
    "address": "2474 GRAND AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027460001",
    "address": "900 HOE AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030100025",
    "address": "1016 E 174 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-04063-0010",
    "address": "2415 E Tremont Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00788-0032",
    "address": "5002 2nd Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02220-0005",
    "address": "97 Sherman Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008380015",
    "address": "43 West 36 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4003180022",
    "address": "33-33 11th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02349-0090",
    "address": "385 Gerard Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3054170001",
    "address": "645 Ocean Parkway",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02575-0050",
    "address": "367 Southern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031420074",
    "address": "2031 WEBSTER AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07733-0021",
    "address": "1534 Utica Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00122-0010",
    "address": "30 Prince Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025100023",
    "address": "1240 WOODYCREST AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027630075",
    "address": "1262 LAFAYETTE AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-08833-0200",
    "address": "2461 Knapp St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-07067-0117",
    "address": "275 Veterans Road W",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2043170019",
    "address": "2180 Bronx Park East",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2032370103",
    "address": "2643 Sedgewick Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008330024",
    "address": "25 West 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01470-0007",
    "address": "411 East 75th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1021360045",
    "address": "648 West 160th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4009070008",
    "address": "4-05 26th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4096940049",
    "address": "148-37 88 Ave, Queens",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033190021",
    "address": "27 East 198 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01257-0027",
    "address": "1062 St Johns Place",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4038100154",
    "address": "74-12 88th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2028260076",
    "address": "1820 Morris Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002240024",
    "address": "451 Washington St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-01717-0155",
    "address": "1107 Goethals Road North",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01016-0551",
    "address": "24-01 Brooklyn-queens Expwy",
    "distress_score": 50,
    "signals": [
      "Low EUI (25)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00295-7503",
    "address": "78 Amity Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-08130-0018",
    "address": "1250 Rockaway Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00243-0056",
    "address": "645-675 Water Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-10789-0264",
    "address": "220-02 Jamaica Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00183-0040",
    "address": "41-02 Northern Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1017170028",
    "address": "11 West 118th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-16166-7502",
    "address": "114-30 Rockaway Beach Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-00974-7503",
    "address": "354 2nd Street,/347-353 3rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-00072-7501",
    "address": "22-14 (18) Jackson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "4-16166-7501",
    "address": "114-06 Rockaway Beach blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00503-0018",
    "address": "184 Prince Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2031580048",
    "address": "217 East 182nd ST.",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1017790060",
    "address": "120 east 131st street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074620007",
    "address": "2628 East 18 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3016247501",
    "address": "265 Marcus Garvey Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022357508",
    "address": "232 Lee Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3060340076",
    "address": "321 86th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02386-0018",
    "address": "425 Keap St",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3074540029",
    "address": "2889 Coney Island Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026330010",
    "address": "1064 Cauldwell Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00786-0068",
    "address": "240 W 37th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (21)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-00812-0042",
    "address": "989 Ave of the Americas",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3052200040",
    "address": "1011",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4161770055",
    "address": "191 BEACH 105 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4161767501",
    "address": "102-04 ROCKAWAY BEACH BLVD",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1005457502",
    "address": "704 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008120001",
    "address": "53-01 1St Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008120020",
    "address": "140 53 St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002307503",
    "address": "20 Greene Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00887-0082",
    "address": "192 Lexington Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3020140026",
    "address": "966 Fulton Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01600-0086",
    "address": "92-03 Corona Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-01600-0130; 4-01600-0086",
    "address": "92-03 Corona Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01868-0073",
    "address": "1341 Atlantic Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01891-0054",
    "address": "921 WEST END AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00384-0022",
    "address": "38-14 30th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3012457501",
    "address": "1500 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00787-0025",
    "address": "225 West 37th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00788-0066",
    "address": "234 W 39th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00811-0056",
    "address": "142 W 36th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3017800131",
    "address": "740 Dekalb Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3013337501",
    "address": "605 East New York ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00235-0001",
    "address": "202 Centre St",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "3044100018",
    "address": "999 Alabama Ave/1020 Georgia Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.9)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-03590-0050",
    "address": "420 Watkins Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05474-7502",
    "address": "1840 52nd street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3001807501",
    "address": "560 State Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05468-7501",
    "address": "1845 52nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4025730162",
    "address": "56-05 55th Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3079200006",
    "address": "8925 Avenue D",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-02664-0001",
    "address": "56-45 58th   STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09761-0018",
    "address": "89-35 162 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-09756-0018",
    "address": "90-15 Parsons Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1002320021; 1002320022",
    "address": "30 Howard Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2026690047",
    "address": "981 Union Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2-03053-0089",
    "address": "4619 Third Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (4.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00195-0030",
    "address": "80 White Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-00225-7502",
    "address": "16 Desbrosses Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01275-0050",
    "address": "295 MADISON AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (27)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1008500004",
    "address": "155 5th Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012750008",
    "address": "9 East 40 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3021810025",
    "address": "95 Ross Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3046870001",
    "address": "555 Remsen Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3022667513",
    "address": "380 WALLABOUT STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008307502",
    "address": "373 Fifth Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (0)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5012080017",
    "address": "3045 Richmond Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2031840005",
    "address": "2386 Walton Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.8)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4026560064",
    "address": "58-75 Queens Midtown Expressway",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3019000067",
    "address": "667 Myrtle Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-07279-0153",
    "address": "2875 West 8th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2025360005",
    "address": "1414 MERRIAM AVE",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008250009",
    "address": "61 West 23rd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3009920001",
    "address": "415 3rd Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4011140011",
    "address": "60-01 31st Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3007710150",
    "address": "4902 Second Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04452-0575",
    "address": "360 Gateway Drive",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3008530001",
    "address": "5801 2 avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02503-0001",
    "address": "198-212 W St",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02608-0025",
    "address": "359-381 Kingsland Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1008880051",
    "address": "148 East 33 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-06233-0034",
    "address": "3824 213th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02140-0017",
    "address": "252 Broadway",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1-02053-0096",
    "address": "335 Edgecombe Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01288-0011",
    "address": "21 East 52nd Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05329-0058",
    "address": "183 OCEAN PARKWAY",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05329-0052",
    "address": "201 OCEAN PARKWAY",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004730618",
    "address": "38-70 12TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1012710023",
    "address": "23 West 55 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1013070043",
    "address": "154 East 53 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.3)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "1012610057",
    "address": "38 West 46th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (6.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-03452-0020",
    "address": "768 Chauncey Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2030317501",
    "address": "2302 Webster avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4103360160",
    "address": "109-15. 178TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02992-0025",
    "address": "456 Johnson Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-05545-0059",
    "address": "1653 65th   STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02195-0001",
    "address": "227 Marcy Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-01923-0049",
    "address": "147 St Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02170-0348",
    "address": "72 Wadsworth Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037837501",
    "address": "330 Hinsdale st",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037820140",
    "address": "350 Snediker Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-00185-0527",
    "address": "1957 RICHMOND TERRACE",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4036080290",
    "address": "6315 Traffic Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050560029",
    "address": "556 Parkside Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3037180001",
    "address": "2021 Pitkin Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4000680055",
    "address": "25-20 Borden Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-04345-0001",
    "address": "783 Georgia Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024720350",
    "address": "1155-1205 Manhattan Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02844-0058",
    "address": "1475 Walton Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02833-0030",
    "address": "1403 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02833-0026",
    "address": "1417 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4018437501",
    "address": "88-01 Queens Blvd",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050820067",
    "address": "141 East 21st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4011940032",
    "address": "3349 55 ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00652-0023",
    "address": "225th 25th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02156-0016",
    "address": "500 W 185th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-02149-0016",
    "address": "2479 Amsterdam Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (17)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02945-0018",
    "address": "1202 Metropolitan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00018-0001",
    "address": "135 Plymouth Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (12.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3053850060",
    "address": "725 McDonald Ave.",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05958-0010",
    "address": "755 West 261 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (9.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-05933-0425",
    "address": "750 West 261 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02929-0042",
    "address": "1247 Grand St.",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01318-7501",
    "address": "227 East 44th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3000557503",
    "address": "100 Gold Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (29.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-02611-0458",
    "address": "48-01 Metropolitan Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029910048",
    "address": "1800 Boston Road",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4002170016",
    "address": "36-04 Skillman Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2025870043",
    "address": "875 EAST 136 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (24)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5012080004",
    "address": "3035 Richmond Terrace",
    "distress_score": 50,
    "signals": [
      "Low EUI (7.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3026630028",
    "address": "47-57 Bridgewater Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4/02851/0022",
    "address": "86-08 Queens Blvd.",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-00806-0026",
    "address": "115 West 30th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "2033160030",
    "address": "50 EAST 196 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (17.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2029340047",
    "address": "1357 BOSTON ROAD",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029270325",
    "address": "16 Rewe Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (1.6)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3029270300",
    "address": "20 Rewe Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3029270100",
    "address": "8 Rewe Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1019500029",
    "address": "302 WEST 124 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1009990012",
    "address": "143 WEST 46 STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02768-0137",
    "address": "500 Worthen St",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01954-7503",
    "address": "1060 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (28)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-00611-0011; 3-00611-0006",
    "address": "480 Van Brunt St",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-01237-0100",
    "address": "141 Andros Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-01966-0063",
    "address": "13-17 Lexington Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-00115-0239; 4-00115-0249",
    "address": "47-30 Dutch Kills St & 47-60 29th St",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-03976-0031; 3-03976-0035",
    "address": "3144-3156 Atlantic Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (13.9)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-05042-7502",
    "address": "1930 Bedford Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005070050",
    "address": "188 Van Brunt Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (20.1)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "4-00600-7501",
    "address": "36-27 31st Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2038700028",
    "address": "1670 East 174th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.6)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "2038920001",
    "address": "1691 East 174th Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3057980001",
    "address": "6223 2nd Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (23)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2027720150",
    "address": "1335 E. Bay Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004307502",
    "address": "42-50 27 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.8)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3-01874-0038",
    "address": "21 Waverly Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (15.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3-02194-0019",
    "address": "212 Willamsburg Street E",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3012500053",
    "address": "1045 St Johns Pl",
    "distress_score": 50,
    "signals": [
      "Low EUI (3.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-03710-0032",
    "address": "1085 Colgate Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (27.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "5-07100-0028",
    "address": "2730 Arthur Kill RD",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050240019",
    "address": "45 OCEAN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (16.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3050240026",
    "address": "45 OCEAN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (22.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067380001",
    "address": "1800 Avenue L",
    "distress_score": 50,
    "signals": [
      "Low EUI (10.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1-01312-7502",
    "address": "465 Park Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3/00888/0007",
    "address": "1901 8th Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.2)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2-02784-0039",
    "address": "305 East 171 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03540-0025;4-03540-0042",
    "address": "1060 Wykoff Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.8)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4-03540-0025",
    "address": "1060 Wykoff Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (2.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "2033190098",
    "address": "2905 Grand Concourse",
    "distress_score": 50,
    "signals": [
      "Low EUI (19.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3024770001",
    "address": "1166 Manhattan Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (24.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "5-01696-0008",
    "address": "2040 Forest Commons",
    "distress_score": 50,
    "signals": [
      "Low EUI (23.3)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1-02121-0010",
    "address": "1056 Saint Nicholas Ave",
    "distress_score": 50,
    "signals": [
      "Low EUI (5.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1003420065",
    "address": "142 Broome Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (14.2)",
      "High Occupancy (95)"
    ]
  },
  {
    "bbl": "1020990040",
    "address": "614 West 153 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.3)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3087267501",
    "address": "35 WEST END AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.1)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3067820038",
    "address": "2148 Ocean Avenue",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.4)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4029777501",
    "address": "62-96 Woodhaven Boulevard",
    "distress_score": 50,
    "signals": [
      "Low EUI (21.5)",
      "High Occupancy (90)"
    ]
  },
  {
    "bbl": "3051317501",
    "address": "2909 TILDEN AVENUE",
    "distress_score": 50,
    "signals": [
      "Low EUI (25.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005950300",
    "address": "185 van dyke st",
    "distress_score": 50,
    "signals": [
      "Low EUI (26.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3005960027",
    "address": "194-204 VAN DYKE ST",
    "distress_score": 50,
    "signals": [
      "Low EUI (11.5)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "4004090011",
    "address": "4035 22nd street",
    "distress_score": 50,
    "signals": [
      "Low EUI (18.6)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "3047860022",
    "address": "1020 EAST 48TH STREET",
    "distress_score": 50,
    "signals": [
      "Low EUI (8.7)",
      "High Occupancy (100)"
    ]
  },
  {
    "bbl": "1016167501",
    "address": "77 E 110 Street",
    "distress_score": 50,
    "signals": [
      "Low EUI (28.9)",
      "High Occupancy (100)"
    ]
  }
];

export async function seedProperties(supabase: any) {
  const { error } = await supabase.from('properties').insert(records);
  if (error) console.error('Error seeding properties:', error);
  else console.log('Successfully seeded 2468 properties');
}
