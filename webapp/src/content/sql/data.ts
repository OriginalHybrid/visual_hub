import type { SqlTableData } from "../../lib/sql-types";

/**
 * Small, hand-picked sample rows for the SQLZOO databases.
 *
 * They are deliberately trimmed: enough rows for every query in the SQL
 * section to produce an interesting result, and no more. Every lesson is
 * validated against exactly this data by tools/validate-sql.mjs, so the
 * tables shown on screen always match what the query really returns.
 */

/* ------------------------------------------------------------------ */
/* world(name, continent, area, population, gdp, capital)               */
/* ------------------------------------------------------------------ */

export const world: SqlTableData = {
  name: "world",
  columns: ["name", "continent", "area", "population", "gdp", "capital"],
  rows: [
    ["Argentina", "South America", 2780400, 44271000, 637000000000, "Buenos Aires"],
    ["Australia", "Oceania", 7692024, 24900000, 1320000000000, "Canberra"],
    ["Brazil", "South America", 8515767, 209500000, 2061000000000, "Brasília"],
    ["Cameroon", "Africa", 475442, 25800000, 38000000000, "Yaoundé"],
    ["Canada", "North America", 9984670, 37060000, 1713000000000, "Ottawa"],
    ["China", "Asia", 9596961, 1386000000, 13610000000000, "Beijing"],
    ["Croatia", "Europe", 56594, 4100000, 61000000000, "Zagreb"],
    ["Denmark", "Europe", 43094, 5800000, 356000000000, "Copenhagen"],
    ["Estonia", "Europe", 45227, 1320000, 31000000000, "Tallinn"],
    ["Finland", "Europe", 338424, 5520000, 274000000000, "Helsinki"],
    ["France", "Europe", 551695, 67060000, 2716000000000, "Paris"],
    ["Germany", "Europe", 357022, 83150000, 4000000000000, "Berlin"],
    ["Hungary", "Europe", 93028, 9770000, 155000000000, "Budapest"],
    ["Iceland", "Europe", 103000, 340000, 24000000000, "Reykjavik"],
    ["India", "Asia", 3166414, 1353000000, 2875000000000, "New Delhi"],
    ["Italy", "Europe", 301340, 60360000, 2085000000000, "Rome"],
    ["Laos", "Asia", 236800, 7200000, 18000000000, "Vientiane"],
    ["Latvia", "Europe", 64589, 1920000, 34000000000, "Riga"],
    ["Lithuania", "Europe", 65300, 2790000, 55000000000, "Vilnius"],
    ["Luxembourg", "Europe", 2586, 602000, 70000000000, "Luxembourg"],
    ["Mexico", "North America", 1964375, 126200000, 1220000000000, "Mexico City"],
    ["Monaco", "Europe", 2, 39000, 7000000000, "Monaco-Ville"],
    ["Morocco", "Africa", 446550, 37800000, 119000000000, "Rabat"],
    ["Mozambique", "Africa", 801590, 29600000, 15000000000, "Maputo"],
    ["Norway", "Europe", 323802, 5379000, 403000000000, "Oslo"],
    ["Peru", "South America", 1285216, 32000000, 223000000000, "Lima"],
    ["Poland", "Europe", 312696, 37990000, 585000000000, "Warsaw"],
    ["Romania", "Europe", 238397, 19500000, 250000000000, "Bucharest"],
    ["Russia", "Europe", 17098246, 144500000, 1780000000000, "Moscow"],
    ["Singapore", "Asia", 728, 5600000, 364000000000, "Singapore"],
    ["Sweden", "Europe", 450295, 10120000, 556000000000, "Stockholm"],
    ["United Kingdom", "Europe", 242495, 66440000, 2825000000000, "London"],
    ["United States", "North America", 9833517, 327200000, 21430000000000, "Washington"],
    ["Yemen", "Asia", 527968, 28400000, 26900000000, "Sana'a"],
  ],
};

/* ------------------------------------------------------------------ */
/* nobel(yr, subject, winner)                                          */
/* ------------------------------------------------------------------ */

export const nobel: SqlTableData = {
  name: "nobel",
  columns: ["yr", "subject", "winner"],
  rows: [
    [1901, "Medicine", "Emil von Behring"],
    [1901, "Physics", "Wilhelm Röntgen"],
    [1906, "Peace", "Theodore Roosevelt"],
    [1919, "Peace", "Woodrow Wilson"],
    [1921, "Physics", "Albert Einstein"],
    [1936, "Literature", "Eugene O'Neill"],
    [1945, "Medicine", "Sir Alexander Fleming"],
    [1949, "Peace", "John Boyd Orr"],
    [1950, "Literature", "Bertrand Russell"],
    [1950, "Physics", "Cecil Powell"],
    [1953, "Literature", "Winston Churchill"],
    [1956, "Physics", "John Bardeen"],
    [1962, "Literature", "John Steinbeck"],
    [1962, "Physics", "Lev Landau"],
    [1968, "Literature", "Yasunari Kawabata"],
    [1970, "Peace", "Norman Borlaug"],
    [1980, "Chemistry", "Paul Berg"],
    [1980, "Literature", "Czeslaw Milosz"],
    [1980, "Medicine", "Baruj Benacerraf"],
    [1980, "Physics", "James Cronin"],
    [1984, "Chemistry", "Bruce Merrifield"],
    [1984, "Literature", "Jaroslav Seifert"],
    [1984, "Medicine", "Niels Jerne"],
    [1984, "Physics", "Carlo Rubbia"],
    [2000, "Chemistry", "Alan Heeger"],
    [2000, "Peace", "Kim Dae-jung"],
    [2001, "Literature", "Sir V. S. Naipaul"],
    [2001, "Peace", "Kofi Annan"],
    [2002, "Peace", "Jimmy Carter"],
    [2003, "Peace", "Shirin Ebadi"],
    [2004, "Literature", "Elfriede Jelinek"],
    [2005, "Literature", "Harold Pinter"],
    [2007, "Physics", "Peter Grünberg"],
    [2009, "Peace", "Barack Obama"],
    [2012, "Chemistry", "Robert Lefkowitz"],
  ],
};

/* ------------------------------------------------------------------ */
/* Football: game(id, mdate, stadium, team1, team2)                     */
/*           goal(matchid, teamid, player, gtime)                       */
/*           eteam(id, teamname, coach)                                 */
/* ------------------------------------------------------------------ */

export const game: SqlTableData = {
  name: "game",
  columns: ["id", "mdate", "stadium", "team1", "team2"],
  rows: [
    [1001, "2012-06-08", "Wrocław Stadium", "GER", "POR"],
    [1002, "2012-06-09", "Lviv Arena", "POR", "NED"],
    [1012, "2012-06-12", "National Stadium, Warsaw", "POL", "GER"],
    [1004, "2012-06-13", "Gdansk Stadium", "GER", "NED"],
    [1005, "2012-06-16", "Poznan Stadium", "POL", "CZE"],
    [1006, "2012-06-18", "Warsaw Stadium", "ITA", "FRA"],
    [1007, "2012-06-20", "Kyiv Stadium", "POL", "FRA"],
  ],
};

export const goal: SqlTableData = {
  name: "goal",
  columns: ["matchid", "teamid", "player", "gtime"],
  rows: [
    [1001, "GER", "Mario Gomez", 12],
    [1001, "POR", "Cristiano Ronaldo", 60],
    [1012, "GER", "Mario Gomez", 45],
    [1012, "POL", "Jakub Blaszczykowski", 30],
    [1012, "GER", "Mesut Özil", 88],
    [1004, "GER", "Miroslav Klose", 5],
    [1004, "GER", "Mario Gomez", 72],
    [1004, "NED", "Arjen Robben", 55],
    [1005, "POL", "Robert Lewandowski", 9],
    [1006, "ITA", "Mario Balotelli", 8],
    [1006, "FRA", "Franck Ribéry", 23],
  ],
};

export const eteam: SqlTableData = {
  name: "eteam",
  columns: ["id", "teamname", "coach"],
  rows: [
    ["GER", "Germany", "Joachim Löw"],
    ["POL", "Poland", "Franciszek Smuda"],
    ["POR", "Portugal", "Fernando Santos"],
    ["NED", "Netherlands", "Bert van Marwijk"],
    ["ITA", "Italy", "Cesare Prandelli"],
    ["CZE", "Czech Republic", "Michal Bílek"],
    ["FRA", "France", "Laurent Blanc"],
  ],
};

/* ------------------------------------------------------------------ */
/* Movies: movie(id, title, yr)                                        */
/*         actor(id, name)                                             */
/*         casting(movieid, actorid, ord)                               */
/* ------------------------------------------------------------------ */

export const movie: SqlTableData = {
  name: "movie",
  columns: ["id", "title", "yr"],
  rows: [
    [1, "Casablanca", 1942],
    [2, "Citizen Kane", 1941],
    [3, "Alien", 1979],
    [4, "Star Trek: The Motion Picture", 1979],
    [5, "Star Trek II: The Wrath of Khan", 1982],
    [6, "Star Trek IV: The Voyage Home", 1986],
    [7, "The Empire Strikes Back", 1980],
    [8, "Raiders of the Lost Ark", 1981],
    [9, "Witness", 1985],
    [10, "The Sound of Music", 1965],
    [11, "Mary Poppins", 1964],
    [12, "Victor/Victoria", 1982],
    [13, "Pillow Talk", 1959],
    [14, "Come September", 1961],
    [15, "Lover Come Back", 1961],
    [16, "The Last Sunset", 1961],
    [17, "Send Me No Flowers", 1964],
    [18, "Man's Favorite Sport?", 1964],
    [19, "To Kill a Mockingbird", 1962],
    [20, "Lawrence of Arabia", 1962],
    [21, "The Man Who Shot Liberty Valance", 1962],
    [22, "Dr. No", 1962],
    [23, "From Russia with Love", 1963],
    [24, "Goldfinger", 1964],
    [25, "Thunderball", 1965],
    [26, "You Only Live Twice", 1967],
    [27, "Diamonds Are Forever", 1971],
    [28, "The Man Who Would Be King", 1975],
    [29, "The Untouchables", 1987],
    [30, "Indiana Jones and the Last Crusade", 1989],
    [31, "The Hunt for Red October", 1990],
    [32, "Highlander", 1986],
    [33, "The Rock", 1996],
    [34, "Marnie", 1964],
    [35, "Murder on the Orient Express", 1974],
    [36, "Finding Forrester", 2000],
    [37, "The Great Train Robbery", 1978],
    [38, "The Boys from Brazil", 1978],
    [39, "Carnal Knowledge", 1971],
    [40, "The Big Chill", 1983],
    [41, "The Anderson Tapes", 1971],
  ],
};

export const actor: SqlTableData = {
  name: "actor",
  columns: ["id", "name"],
  rows: [
    [1, "Humphrey Bogart"],
    [2, "Ingrid Bergman"],
    [3, "Orson Welles"],
    [4, "Sigourney Weaver"],
    [5, "William Shatner"],
    [6, "Leonard Nimoy"],
    [7, "Harrison Ford"],
    [8, "Mark Hamill"],
    [9, "Julie Andrews"],
    [10, "Christopher Plummer"],
    [11, "Robert Preston"],
    [12, "Rock Hudson"],
    [13, "Doris Day"],
    [14, "Sean Connery"],
    [15, "Gregory Peck"],
    [16, "Peter O'Toole"],
    [17, "James Stewart"],
    [18, "John Wayne"],
    [19, "Ursula Andress"],
    [20, "Tippi Hedren"],
    [21, "Laurence Olivier"],
    [22, "Art Garfunkel"],
    [23, "Jack Nicholson"],
    [24, "Candice Bergen"],
    [25, "Glenn Close"],
    [26, "Kevin Kline"],
  ],
};

export const casting: SqlTableData = {
  name: "casting",
  columns: ["movieid", "actorid", "ord"],
  rows: [
    [1, 1, 1], [1, 2, 2],
    [2, 3, 1],
    [3, 4, 1],
    [4, 5, 1], [4, 6, 2],
    [5, 5, 1], [5, 6, 2],
    [6, 5, 1], [6, 6, 2],
    [7, 8, 1], [7, 7, 2],
    [8, 7, 1],
    [9, 7, 1],
    [10, 9, 1], [10, 10, 2],
    [11, 9, 1],
    [12, 9, 1], [12, 11, 2],
    [13, 12, 1], [13, 13, 2],
    [14, 12, 1],
    [15, 12, 1], [15, 13, 2],
    [16, 12, 1],
    [17, 12, 1], [17, 13, 2],
    [18, 12, 1],
    [19, 15, 1],
    [20, 16, 1],
    [21, 17, 1], [21, 18, 2],
    [22, 14, 1], [22, 19, 2],
    [23, 14, 1],
    [24, 14, 1],
    [25, 14, 1],
    [26, 14, 1],
    [27, 14, 1],
    [28, 14, 1],
    [29, 14, 2],
    [30, 7, 1], [30, 14, 2],
    [31, 14, 1],
    [32, 14, 1],
    [33, 14, 1],
    [34, 14, 1], [34, 20, 2],
    [35, 14, 1], [35, 21, 2],
    [36, 14, 1],
    [37, 14, 1], [37, 21, 2],
    [38, 15, 1], [38, 21, 2],
    [39, 22, 1], [39, 23, 2], [39, 24, 3],
    [40, 25, 1], [40, 26, 2],
    [41, 14, 1],
  ],
};

/* ------------------------------------------------------------------ */
/* School: teacher(id, name, dept, mobile)                              */
/*         dept(id, name)                                              */
/* ------------------------------------------------------------------ */

export const teacher: SqlTableData = {
  name: "teacher",
  columns: ["id", "name", "dept", "mobile"],
  rows: [
    [101, "Shrivell", 1, "07986 444 2266"],
    [102, "Throd", 1, "07966 233 333"],
    [103, "Sprong", 2, null],
    [104, "Spiregrain", null, "07966 333 444"],
    [105, "Cutflower", 3, "07986 555 555"],
    [106, "Deadyawn", null, null],
    [107, "Dumbwaite", 2, null],
  ],
};

export const dept: SqlTableData = {
  name: "dept",
  columns: ["id", "name"],
  rows: [
    [1, "Computing"],
    [2, "Design"],
    [3, "Engineering"],
    [4, "Science"],
  ],
};

/* ------------------------------------------------------------------ */
/* General elections: ge(yr, constituency, party, votes, lastName)     */
/* ------------------------------------------------------------------ */

export const ge: SqlTableData = {
  name: "ge",
  columns: ["yr", "constituency", "party", "votes", "lastName"],
  rows: [
    [2015, "S14000021", "SNP", 21000, "Brock"],
    [2015, "S14000021", "Labour", 18000, "Murray"],
    [2015, "S14000021", "Conservative", 8000, "Rust"],
    [2017, "S14000021", "SNP", 18800, "Sheppard"],
    [2017, "S14000021", "Labour", 15600, "Gilmore"],
    [2017, "S14000021", "Conservative", 11000, "Mackie"],
    [2017, "S14000021", "Liberal Democrat", 3000, "Nunn"],
    [2017, "S14000022", "SNP", 17000, "Hendry"],
    [2017, "S14000022", "Conservative", 12000, "Whyte"],
    [2017, "S14000022", "Labour", 11000, "Cook"],
    [2017, "S14000023", "Labour", 19000, "Jardine"],
    [2017, "S14000023", "SNP", 16000, "Gethins"],
    [2017, "S14000023", "Conservative", 13000, "Davis"],
    [2017, "S14000024", "SNP", 18500, "Cherry"],
    [2017, "S14000024", "Labour", 16200, "Mullins"],
    [2017, "S14000024", "Conservative", 14000, "Miller"],
    [2017, "S14000024", "Liberal Democrat", 4500, "Boyd"],
    [2017, "S14000025", "Conservative", 17500, "Robertson"],
    [2017, "S14000025", "SNP", 15000, "Whiteford"],
    [2017, "S14000025", "Labour", 12000, "Baxter"],
    [2017, "S14000026", "SNP", 20000, "Lyon"],
    [2017, "S14000026", "Conservative", 12500, "Dunlop"],
    [2017, "S14000026", "Labour", 10500, "McIntyre"],
    [2017, "E14000007", "Labour", 23000, "Smith"],
    [2017, "E14000007", "Conservative", 18000, "Jones"],
  ],
};

/* ------------------------------------------------------------------ */
/* Buses: stops(id, name)                                              */
/*        route(num, company, stop)                                    */
/* ------------------------------------------------------------------ */

export const stops: SqlTableData = {
  name: "stops",
  columns: ["id", "name"],
  rows: [
    [24, "Chalmers Street"],
    [38, "Gyle Centre"],
    [53, "Craiglockhart"],
    [115, "Haymarket"],
    [137, "Leith"],
    [149, "London Road"],
    [170, "Tollcross"],
  ],
};

export const route: SqlTableData = {
  name: "route",
  columns: ["num", "company", "stop"],
  rows: [
    ["4", "LRT", 53],
    ["4", "LRT", 24],
    ["4", "LRT", 149],
    ["4", "LRT", 170],
    ["10", "LRT", 137],
    ["10", "LRT", 115],
    ["10", "LRT", 170],
    ["22", "LRT", 53],
    ["22", "LRT", 115],
    ["22", "LRT", 170],
    ["4", "SMT", 149],
    ["4", "SMT", 115],
    ["22", "SMT", 38],
    ["22", "SMT", 137],
  ],
};

/* ------------------------------------------------------------------ */
/* LeetCode database problems: shared sample schemas                   */
/* ------------------------------------------------------------------ */

/* Person(id, email, firstName, lastName) + Address(addressId, personId, city, state) */

export const person: SqlTableData = {
  name: "person",
  columns: ["id", "email", "firstName", "lastName"],
  rows: [
    [1, "john@example.com", "Wang", "Allen"],
    [2, "bob@example.com", "Alice", "Bob"],
    [3, "john@example.com", "Carol", "Smith"],
    [4, "alice@example.com", "Dave", "Jones"],
    [5, "bob@example.com", "Eve", "Brown"],
  ],
};

export const address: SqlTableData = {
  name: "address",
  columns: ["addressId", "personId", "city", "state"],
  rows: [
    [1, 2, "New York", "New York"],
    [2, 3, "San Francisco", "California"],
    [3, 5, "Seattle", "Washington"],
  ],
};

/* Employee(id, name, salary, managerId, departmentId, company, month, sex) */

export const employee: SqlTableData = {
  name: "employee",
  columns: ["id", "name", "salary", "managerId", "departmentId", "company", "month", "sex"],
  rows: [
    [1, "Joe", 70000, 3, 1, "Acme", 1, "m"],
    [2, "Henry", 80000, 4, 2, "Acme", 1, "m"],
    [3, "Sam", 60000, null, 2, "Acme", 1, "m"],
    [4, "Max", 90000, null, 1, "Beta", 1, "m"],
    [5, "Janet", 69000, 4, 1, "Beta", 1, "f"],
    [6, "Randy", 85000, 4, 1, "Acme", 1, "m"],
    [7, "Will", 70000, 4, 1, "Acme", 1, "m"],
    [8, "Bob", 78000, 4, 1, "Beta", 1, "m"],
    [9, "Alice", 55000, 3, 2, "Beta", 1, "f"],
    [10, "Scott", 65000, 3, 2, "Acme", 1, "m"],
    [11, "Tom", 72000, 3, 2, "Beta", 1, "m"],
    [12, "Kim", 81000, 4, 2, "Acme", 1, "f"],
  ],
};

export const department: SqlTableData = {
  name: "department",
  columns: ["dept_id", "dept_name"],
  rows: [
    [1, "IT"],
    [2, "Sales"],
  ],
};

/* Student(id, name, continent, dept_id) */

export const student: SqlTableData = {
  name: "student",
  columns: ["id", "name", "continent", "dept_id"],
  rows: [
    [1, "Jack", "America", 1],
    [2, "Jane", "America", 2],
    [3, "Ana", "Asia", 1],
    [4, "Ravi", "Asia", 2],
    [5, "Lucas", "Europe", 1],
    [6, "Mia", "Europe", 2],
    [7, "Leo", "America", 2],
  ],
};

/* Customer(id, name, refereeId) */

export const customer: SqlTableData = {
  name: "customer",
  columns: ["id", "name", "refereeId"],
  rows: [
    [1, "Will", null],
    [2, "Jane", null],
    [3, "Alex", 2],
    [4, "Bill", null],
    [5, "Zack", 1],
    [6, "Mark", 2],
  ],
};

/* Orders(order_id, customer_id, com_id, sales_id, amount, order_date) */

export const orders: SqlTableData = {
  name: "orders",
  columns: ["order_id", "customer_id", "com_id", "sales_id", "amount", "order_date"],
  rows: [
    [1, 1, 1, 1, 70000, "2014-01-01"],
    [2, 2, 2, 2, 50000, "2014-01-02"],
    [3, 3, 1, 3, 40000, "2014-01-03"],
    [4, 4, 3, 4, 30000, "2014-01-04"],
    [5, 5, 1, 5, 20000, "2014-01-05"],
    [6, 2, 2, 2, 10000, "2014-01-06"],
  ],
};

export const salesperson: SqlTableData = {
  name: "salesperson",
  columns: ["sales_id", "name"],
  rows: [
    [1, "John"],
    [2, "Amy"],
    [3, "Mark"],
    [4, "Alex"],
    [5, "Zoe"],
  ],
};

export const company: SqlTableData = {
  name: "company",
  columns: ["com_id", "name", "city"],
  rows: [
    [1, "RED", "Boston"],
    [2, "ORANGE", "New York"],
    [3, "YELLOW", "Boston"],
  ],
};

/* Scores(id, score) */

export const scores: SqlTableData = {
  name: "scores",
  columns: ["id", "score"],
  rows: [
    [1, 3.5],
    [2, 3.65],
    [3, 4.0],
    [4, 3.85],
    [5, 4.0],
    [6, 3.65],
  ],
};

/* Logs(id, num) */

export const logs: SqlTableData = {
  name: "logs",
  columns: ["id", "num"],
  rows: [
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 2],
    [5, 1],
    [6, 2],
    [7, 2],
    [8, 3],
    [9, 3],
    [10, 3],
    [11, 3],
  ],
};

/* Weather(id, recordDate, temperature) */

export const weather: SqlTableData = {
  name: "weather",
  columns: ["id", "recordDate", "temperature"],
  rows: [
    [1, "2015-01-01", 10],
    [2, "2015-01-02", 25],
    [3, "2015-01-03", 20],
    [4, "2015-01-04", 30],
  ],
};

/* Trips(id, client_id, driver_id, city_id, status, request_at) + Users(users_id, banned, role) */

export const trips: SqlTableData = {
  name: "trips",
  columns: ["id", "client_id", "driver_id", "city_id", "status", "request_at"],
  rows: [
    [1, 1, 10, 1, "completed", "2013-10-01"],
    [2, 2, 11, 1, "cancelled_by_driver", "2013-10-01"],
    [3, 3, 12, 6, "completed", "2013-10-01"],
    [4, 4, 13, 6, "cancelled_by_client", "2013-10-01"],
    [5, 1, 10, 1, "completed", "2013-10-02"],
    [6, 2, 11, 6, "completed", "2013-10-02"],
    [7, 3, 12, 6, "completed", "2013-10-03"],
    [8, 4, 13, 6, "cancelled_by_driver", "2013-10-03"],
  ],
};

export const users: SqlTableData = {
  name: "users",
  columns: ["users_id", "banned", "role"],
  rows: [
    [1, "No", "client"],
    [2, "Yes", "client"],
    [3, "No", "client"],
    [4, "No", "client"],
    [10, "No", "driver"],
    [11, "No", "driver"],
    [12, "No", "driver"],
    [13, "No", "driver"],
  ],
};

/* Seat(id, student) */

export const seat: SqlTableData = {
  name: "seat",
  columns: ["id", "student"],
  rows: [
    [1, "Abbot"],
    [2, "Doris"],
    [3, "Emerson"],
    [4, "Green"],
    [5, "Jeames"],
  ],
};

/* Stadium(id, visit_date, people) */

export const stadium: SqlTableData = {
  name: "stadium",
  columns: ["id", "visit_date", "people"],
  rows: [
    [1, "2017-01-01", 10],
    [2, "2017-01-02", 109],
    [3, "2017-01-03", 150],
    [4, "2017-01-04", 99],
    [5, "2017-01-05", 145],
    [6, "2017-01-06", 1455],
    [7, "2017-01-07", 199],
    [8, "2017-01-08", 188],
    [9, "2017-01-09", 98],
  ],
};

/* Tree(id, p_id) */

export const tree: SqlTableData = {
  name: "tree",
  columns: ["id", "p_id"],
  rows: [
    [1, null],
    [2, 1],
    [3, 1],
    [4, 2],
    [5, 2],
  ],
};

/* Triangle(x, y, z) */

export const triangle: SqlTableData = {
  name: "triangle",
  columns: ["x", "y", "z"],
  rows: [
    [13, 15, 30],
    [10, 20, 15],
  ],
};

/* Point(x, y) */

export const point: SqlTableData = {
  name: "point",
  columns: ["x", "y"],
  rows: [
    [-1, -1],
    [0, 0],
    [1, 1],
    [3, 3],
  ],
};

/* Follow(followee, follower) */

export const follow: SqlTableData = {
  name: "follow",
  columns: ["followee", "follower"],
  rows: [
    ["A", "B"],
    ["B", "C"],
    ["A", "C"],
    ["D", "E"],
    ["B", "D"],
    ["A", "D"],
  ],
};

/* Candidate(id, name) + Vote(id, candidateId) */

export const candidate: SqlTableData = {
  name: "candidate",
  columns: ["id", "name"],
  rows: [
    [1, "A"],
    [2, "B"],
    [3, "C"],
    [4, "D"],
    [5, "E"],
  ],
};

export const vote: SqlTableData = {
  name: "vote",
  columns: ["id", "candidateId"],
  rows: [
    [1, 2],
    [2, 2],
    [3, 2],
    [4, 3],
    [5, 3],
    [6, 1],
  ],
};

/* Bonus(empId, bonus) */

export const bonus: SqlTableData = {
  name: "bonus",
  columns: ["empId", "bonus"],
  rows: [
    [2, 500],
    [3, 1500],
    [4, 800],
  ],
};

/* survey_log(uid, action, question_id, answer_id, q_num, timestamp) */

export const surveyLog: SqlTableData = {
  name: "survey_log",
  columns: ["uid", "action", "question_id", "answer_id", "q_num", "timestamp"],
  rows: [
    [1, "show", 285, null, 1, 123],
    [2, "answer", 285, 124124, 1, 124],
    [3, "show", 369, null, 2, 125],
    [4, "skip", 369, null, 2, 126],
    [5, "show", 369, null, 2, 127],
    [6, "answer", 369, 124125, 2, 128],
  ],
};

/* Numbers(number, frequency) */

export const numbers: SqlTableData = {
  name: "numbers",
  columns: ["number", "frequency"],
  rows: [
    [1, 1],
    [2, 3],
    [3, 1],
    [4, 2],
    [5, 1],
  ],
};

/* Insurance(pid, tiv_2015, tiv_2016, lat, lon) */

export const insurance: SqlTableData = {
  name: "insurance",
  columns: ["pid", "tiv_2015", "tiv_2016", "lat", "lon"],
  rows: [
    [1, 10, 5, 10, 20],
    [2, 20, 10, 10, 20],
    [3, 10, 15, 30, 40],
    [4, 10, 20, 40, 50],
    [5, 30, 25, 50, 60],
  ],
};

/* Courses(student, class) */

export const courses: SqlTableData = {
  name: "courses",
  columns: ["student", "class"],
  rows: [
    ["A", "Math"],
    ["B", "Math"],
    ["C", "Math"],
    ["D", "Math"],
    ["E", "Math"],
    ["F", "Science"],
    ["G", "Science"],
    ["A", "Science"],
  ],
};

/* Friend_request(sender_id, send_to_id, request_date) + Request_accepted(requester_id, accepter_id, accept_date) */

export const friendRequest: SqlTableData = {
  name: "friend_request",
  columns: ["sender_id", "send_to_id", "request_date"],
  rows: [
    [1, 2, "2016-06-01"],
    [2, 3, "2016-06-01"],
    [3, 4, "2016-06-01"],
    [4, 5, "2016-06-01"],
    [6, 7, "2016-06-02"],
  ],
};

export const requestAccepted: SqlTableData = {
  name: "request_accepted",
  columns: ["requester_id", "accepter_id", "accept_date"],
  rows: [
    [1, 2, "2016-06-02"],
    [1, 2, "2016-06-03"],
    [2, 3, "2016-06-03"],
    [2, 3, "2016-06-04"],
    [3, 4, "2016-06-05"],
    [5, 1, "2016-06-06"],
  ],
};

/* Cinema(id, movie, description, rating) + Cinema_seats(seat_id, free) */

export const cinema: SqlTableData = {
  name: "cinema",
  columns: ["id", "movie", "description", "rating"],
  rows: [
    [1, "War", "great 3D", 8.9],
    [2, "Science", "fiction", 8.5],
    [3, "irish", "boring", 6.2],
    [4, "Ice song", "Fantacy", 8.6],
    [5, "House card", "Interesting", 9.1],
  ],
};

export const cinemaSeats: SqlTableData = {
  name: "cinema_seats",
  columns: ["seat_id", "free"],
  rows: [
    [1, 1],
    [2, 0],
    [3, 1],
    [4, 1],
    [5, 1],
    [6, 0],
    [7, 1],
    [8, 1],
  ],
};

/* Number(num) */

export const number: SqlTableData = {
  name: "number",
  columns: ["num"],
  rows: [[8], [8], [3], [3], [1], [4], [5], [6]],
};

/* Salary(id, employee_id, amount, pay_date) - monthly payments */

export const salary: SqlTableData = {
  name: "salary",
  columns: ["id", "employee_id", "amount", "pay_date"],
  rows: [
    [1, 1, 9000, "2017-03-31"],
    [2, 2, 6000, "2017-03-31"],
    [3, 3, 10000, "2017-03-31"],
    [4, 4, 12000, "2017-03-31"],
    [5, 1, 8000, "2017-02-28"],
    [6, 2, 7000, "2017-02-28"],
    [7, 3, 6000, "2017-02-28"],
  ],
};

/* EmployeeMonths(id, month, salary) - one row per employee-month */

export const employeeMonths: SqlTableData = {
  name: "employee_months",
  columns: ["id", "month", "salary"],
  rows: [
    [1, 1, 20],
    [2, 1, 20],
    [1, 2, 30],
    [2, 2, 30],
    [3, 2, 40],
    [1, 3, 40],
    [3, 3, 60],
    [1, 4, 60],
    [3, 4, 70],
  ],
};

/** Every sample table, keyed by name - used by the validator to build the DB. */
export const sampleTables: SqlTableData[] = [
  world,
  nobel,
  game,
  goal,
  eteam,
  movie,
  actor,
  casting,
  teacher,
  dept,
  ge,
  stops,
  route,
  person,
  address,
  employee,
  department,
  student,
  customer,
  orders,
  salesperson,
  company,
  scores,
  logs,
  weather,
  trips,
  users,
  seat,
  stadium,
  tree,
  triangle,
  point,
  follow,
  candidate,
  vote,
  bonus,
  surveyLog,
  numbers,
  insurance,
  courses,
  friendRequest,
  requestAccepted,
  cinema,
  cinemaSeats,
  number,
  salary,
  employeeMonths,
];
