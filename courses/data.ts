// definition of data structure (Interface)
interface Lesson {
  id: string;
  title: string;
  description: string;
  example: string;
  video: string;
}

interface Course {
  [key: string]: Lesson;
}

export const coursesData: Record<string, Course> = {
  html: {
    // ... (الدروس السابقة: intro, editors, basic, elements, attributes, headings, paragraphs, styles, formatting)

    comments: {
      id: "comments",
      title: "HTML Comments",
      description: "HTML comments are not displayed in the browser, but they can help document your HTML source code. You can add comments to your HTML source by using the following syntax: <!-- Write your comments here -->",
      example: `<!-- This is a comment -->
<p>This is a paragraph.</p>
<!-- Remember to add more info here -->`,
      video: "https://www.youtube.com/embed/S90m7I_3Isc"
    },
    colors: {
      id: "colors",
      title: "HTML Colors",
      description: "HTML colors are specified with predefined color names, or with RGB, HEX, HSL, RGBA, or HSLA values. You can set the background color, text color, and border color for HTML elements.",
      example:` <h1 style="background-color:DodgerBlue;">Hello World</h1>
<p style="color:Tomato;">Lorem ipsum...</p>
<p style="border:2px solid Violet;">Hello World</p>`,
      video: "https://www.youtube.com/embed/XpZ57N6A4_U"
    },
    links: {
      id: "links",
      title: "HTML Links",
      description: "Links are found in nearly all web pages. Links allow users to click their way from page to page. The HTML <a> tag defines a hyperlink.",
      example:` <a href="https://www.w3schools.com/" target="_blank">This is a link</a>`,
      video: "https://www.youtube.com/embed/Z0XisR_t96I"
    },
    images: {
      id: "images",
      title: "HTML Images",
      description: "Images can improve the design and the appearance of a web page. The <img> tag is used to embed an image in a web page. Images are not technically inserted into a web page; images are linked to web pages.",
      example: `<img src="pic_trulli.jpg" alt="Italian Trulli" width="500" height="333">`,
      video: "https://www.youtube.com/embed/09oErZ_N-M8"
    },
    tables: {
      id: "tables",
      title: "HTML Tables",
      description: "HTML tables allow web developers to arrange data into rows and columns. A table in HTML consists of table cells inside rows and columns.",
      example: `<table>
  <tr>
    <th>Company</th>
    <th>Contact</th>
  </tr>
  <tr>
    <td>Alfreds Futterkiste</td>
    <td>Maria Anders</td>
  </tr>
</table>`,
      video: "https://www.youtube.com/embed/D_2W06D_19E"
    },
    ids: {
      id: "ids",
      title: "HTML Id",
      description: "The HTML id attribute is used to specify a unique id for an HTML element. You cannot have more than one element with the same id in an HTML document.",
      example:` <h1 id="myHeader">My Header</h1>
<p>A paragraph...</p>`,
      video: "https://www.youtube.com/embed/0msh9B6vI28"
    },
    classes: {
      id: "classes",
      title: "HTML Classes",
      description: "The HTML class attribute is used to specify a class for an HTML element. Multiple HTML elements can share the same class. The class attribute is often used to point to a class name in a style sheet.",
      example:` <div class="city">
  <h2>London</h2>
  <p>London is the capital of England.</p>
</div>`,
      video: "https://www.youtube.com/embed/1vAn95y8T00"
    },
    buttons: {
      id: "buttons",
      title: "HTML Buttons",
      description: "The HTML <button> tag defines a clickable button. Inside the <button> element you can put text (and tags like <i>, <b>, <strong>, <br>, <img>, etc.)",
      example:` <button type="button" onclick="alert('Hello World!')">Click Me!</button>`,
      video: "https://www.youtube.com/embed/G_un-V86Cis"
      },
    javascript: {
      id: "javascript",
      title: "HTML JavaScript",
      description: "JavaScript makes HTML pages more dynamic and interactive. The HTML <script> tag is used to define a client-side script (JavaScript).",
      example: `<button type="button" onclick="myFunction()">Click Me!</button>
<script>
function myFunction() {
  alert("Hello from JavaScript!");
}
</script>`,
      video: "https://www.youtube.com/embed/W6NZfCO5SIk"
    },
    iframes: {
      id: "iframes",
      title: "HTML Iframes",
      description: "An HTML iframe is used to display a web page within a web page. The syntax for an iframe is <iframe src='url' title='description'></iframe>.",
      example: `<iframe src="demo_iframe.htm" height="200" width="300" title="Iframe Example"></iframe>`,
      video: "https://www.youtube.com/embed/m7S_Xv_q-f4"
    },
    layout: {
      id: "layout",
      title: "HTML Layout",
      description: "Websites often display content in multiple columns (like a magazine or newspaper). HTML has several semantic elements that define the different parts of a web page (header, nav, section, article, footer).",
      example: `<header><h2>Cities</h2></header>
<nav><ul><li><a href="#">London</a></li></ul></nav>
<article><h1>London</h1><p>London is the capital...</p></article>
<footer><p>Footer Information</p></footer>`,
      video: "https://www.youtube.com/embed/9GvXN59T8jE"
    }
  },



  php: {
    intro: {
      id: "intro",
      title: "PHP Introduction",
      description: "PHP (Hypertext Preprocessor) is a widely-used, open source scripting language. PHP scripts are executed on the server, and it is powerful enough to be at the core of the biggest blogging system on the web (WordPress)!",
      example:` <?php
echo "Hello World!";
?>`,
      video: "https://www.youtube.com/embed/2eebptXfEvw"
    },
    comments: {
      id: "comments",
      title: "PHP Comments",
      description: "Comments in PHP code are not read as part of the program. Their only purpose is to be read by someone who is looking at the code.",
      example:` <?php
// This is a single-line comment
# This is also a single-line comment
/* This is a multiple-line comment block
   that spans over multiple lines */
?>`,
      video: "https://www.youtube.com/embed/S90m7I_3Isc"
    },
    variables: {
      id: "variables",
      title: "PHP Variables",
      description: "In PHP, a variable starts with the $ sign, followed by the name of the variable. PHP has no command for declaring a variable; it is created the moment you first assign a value to it.",
      example: `<?php
$txt = "Hello world!";
$x = 5;
$y = 10.5;
echo $txt;
?>`,
      video: "https://www.youtube.com/embed/78S8_tO9C3s"
    },
    data_types: {
      id: "data_types",
      title: "PHP Data Types",
      description: "Variables can store data of different types. PHP supports String, Integer, Float, Boolean, Array, Object, NULL, and Resource.",
      example:` <?php
$x = "Hello"; // String
$y = 5964;    // Integer
$z = true;    // Boolean
$arr = array("Volvo","BMW","Toyota"); // Array
?>`,
      video: "https://www.youtube.com/embed/K9W7p-S_XyA"
    },
    strings: {
      id: "strings",
      title: "PHP Strings",
      description: "A string is a sequence of characters, like 'Hello world!'. PHP provides many functions to manipulate strings like strlen(), str_word_count(), and strrev().",
      example:`<?php
echo strlen("Hello world!"); // outputs 12
echo strrev("Hello world!"); // outputs !dlrow olleH
?>`,
      video: "https://www.youtube.com/embed/mN_76X-f7m4"
    },
    numbers: {
      id: "numbers",
      title: "PHP Numbers",
      description: "PHP provides automatic data type conversion. So, if you assign an integer value to a variable, the type of that variable will automatically be an integer.",
      example: `<?php
$a = 5;
$b = 5.34;
var_dump(is_int($a)); // Returns true
var_dump(is_float($b)); // Returns true
?>`,
      video: "https://www.youtube.com/embed/Eub2V2nZ-R4"
    },
    math: {
      id: "math",
      title: "PHP Math",
      description: "PHP has a set of math functions that allows you to perform mathematical tasks on numbers (pi, min, max, abs, sqrt, round, and rand).",
      example:`<?php
echo(pi()); // 3.1415926535898
echo(min(0, 150, 30, -20));  // -20
echo(sqrt(64));  // 8
echo(rand(1, 10)); // random number
?>`,
      video: "https://www.youtube.com/embed/8I9pI8W_6n8"
    },
    operators: {
      id: "operators",
      title: "PHP Operators",
      description: "Operators are used to perform operations on variables and values. PHP divides operators into Arithmetic, Assignment, Comparison, and Logical operators.",
      example: `<?php
$x = 10;  
$y = 4;
echo $x + $y; // Addition
echo $x % $y; // Modulus
var_dump($x == $y); // Equality check
?>`,
      video: "https://www.youtube.com/embed/L_fI6R_t5vE"
    },
    switch: {
      id: "switch",
      title: "PHP Switch",
      description: "The switch statement is used to perform different actions based on different conditions. It works by comparing an expression to multiple cases.",
      example: `<?php
$favcolor = "red";
switch ($favcolor) {
  case "red":
    echo "Your favorite color is red!";
    break;
  case "blue":
    echo "Your favorite color is blue!";
    break;
  default:
    echo "Color not found!";
}
?>`,
      video: "https://www.youtube.com/embed/0XzW5M-qWwA"
    },
    loops: {
      id: "loops",
      title: "PHP Loops",
      description: "Loops are used to execute the same block of code again and again as long as a certain condition is true. PHP supports while, do...while, for, and foreach.",
      example: `<?php
for ($x = 0; $x <= 5; $x++) {
  echo "The number is: $x <br>";
}

$colors = array("red", "green", "blue");
foreach ($colors as $value) {
  echo "$value <br>";
}
?>`,
      video: "https://www.youtube.com/embed/pW_E67-0_Kk"
    },
    functions: {
      id: "functions",
      title: "PHP Functions",
      description: "The real power of PHP comes from its functions. A function is a block of statements that can be used repeatedly in a program. It will not execute automatically when a page loads.",
      example:` <?php
function writeMsg($name) {
  echo "Hello $name!";
}

writeMsg("User"); // Call the function
?>`,
      video: "https://www.youtube.com/embed/wEAb67vTfH8"
    }
  },



python: {
    intro: {
      id: "intro",
      title: "Python Intro",
      description: "Python is a popular programming language. It was created by Guido van Rossum, and released in 1991. It is used for web development, software development, mathematics, and system scripting.",
      example: `print("Hello, World!")`,
      video: "https://www.youtube.com/embed/_uQrJ0TkZlc"
    },
    get_started: {
      id: "get_started",
      title: "Python Get Started",
      description: "To install Python on Windows, go to python.org and download the latest version. You can check if python is installed by typing 'python --version' in your terminal.",
      example:` C:\\Users\\Your Name>python --version`,
      video: "https://www.youtube.com/embed/Ssh71_3dAsM"
    },
    syntax: {
      id: "syntax",
      title: "Python Syntax",
      description: "Python syntax can be executed by writing directly in the Command Line. Indentation refers to the spaces at the beginning of a code line; it is very important in Python.",
      example: `if 5 > 2:
  print("Five is greater than two!")`,
      video: "https://www.youtube.com/embed/m67-bba6v2Y"
    },
    variables: {
      id: "variables",
      title: "Python Variables",
      description: "In Python, variables are created when you assign a value to it. You do not need to declare types.",
      example:` x = 5
y = "John"
print(x)
print(y)`,
      video: "https://www.youtube.com/embed/TqPzwenh9K8"
    },
    lists: {
      id: "lists",
      title: "Python Lists",
      description: "Lists are used to store multiple items in a single variable. Lists are ordered, changeable, and allow duplicate values.",
      example: `thislist = ["apple", "banana", "cherry"]
print(thislist)`,
      video: "https://www.youtube.com/embed/9OeznAkyQz4"
    },
    // ---- البرمجة كائنية التوجه (OOP) من الصورة الثانية ----
    oop: {
      id: "oop",
      title: "Python OOP",
      description: "Object-oriented programming is a programming paradigm based on the concept of 'objects', which can contain data and code.",
      example:` # Python is an object oriented programming language.
# Almost everything in Python is an object.`,
      video: "https://www.youtube.com/embed/JeznW_7DlB0"
    },
    classes: {
      id: "classes",
      title: "Python Classes/Objects",
      description: "A Class is like an object constructor, or a 'blueprint' for creating objects.",
      example:` class MyClass:
  x = 5

p1 = MyClass()
print(p1.x)`,
      video: "https://www.youtube.com/embed/ZDa-Z5JzLYM"
    },
    init_method: {
      id: "init_method",
      title: "Python init Method",
      description: "All classes have a function called init(), which is always executed when the class is being initiated.",
      example: `class Person:
  def __init__(self, name, age):
    self.name = name
    self.age = age

p1 = Person("John", 36)
print(p1.name)`,
      video: "https://www.youtube.com/embed/8O5kX73OkIY"
    },
    inheritance: {
      id: "inheritance",
      title: "Python Inheritance",
      description: "Inheritance allows us to define a class that inherits all the methods and properties from another class.",
      example:` class Student(Person):
  pass # inherits from Person,
      video: "https://www.youtube.com/embed/Cn7AkDb4pIU"
    },
    // ---- التعامل مع الملفات (File Handling) ----
    file_handling: {
      id: "file_handling",
      title: "Python File Handling",
      description: "The key function for working with files in Python is the open() function. It takes two parameters: filename, and mode.",
      example: f = open("demofile.txt", "rt")`,
      video: "https://www.youtube.com/embed/vuyb7w89Uxs"
    },
    read_files: {
      id: "read_files",
      title: "Python Read Files",
      description: "To read the content of a file, you can use the read() method after opening it.",
      example: `f = open("demofile.txt", "r")
print(f.read()),
      video: "https://www.youtube.com/embed/4mX0uPQFLDU"
    },
    // ---- المكتبات العلمية (Python Modules) ----
    numpy: {
      id: "numpy",
      title: "NumPy Tutorial",
      description: "NumPy is a Python library used for working with arrays. It also has functions for working in domain of linear algebra, fourier transform, and matrices.",
      example: import numpy as np
arr = np.array([1, 2, 3, 4, 5])
print(arr)`,
      video: "https://www.youtube.com/embed/QUT1VHiLmmI"
    },
    pandas: {
      id: "pandas",
      title: "Pandas Tutorial",
      description: "Pandas is a Python library used for working with data sets. It has functions for analyzing, cleaning, exploring, and manipulating data.",
      example: `import pandas as pd
mydataset = {'cars': ["BMW", "Volvo"], 'passings': [3, 7]}
myvar = pd.DataFrame(mydataset)
print(myvar)`,
      video: "https://www.youtube.com/embed/vmEHCJofslg"
    }
  },


  kotlin: {
    intro: {
      id: "intro",
      title: "Kotlin Intro",
      description: "Kotlin is a modern, trending programming language. It is easy to learn, especially if you already know Java (it is 100% interoperable with Java). Kotlin is used for Android apps, server-side development, and much more.",
      example:` fun main() {
  println("Hello World")
}`,
      video: "https://www.youtube.com/embed/F9UC9DY-vIU"
    },
    get_started: {
      id: "get_started",
      title: "Kotlin Get Started",
      description: "To start using Kotlin, you can use an IDE like IntelliJ IDEA or Android Studio. You can also run Kotlin code online using the Kotlin Playground.",
      example: // First Kotlin Program
`fun main() {
  println("Welcome to Kotlin!")
}`,
      video: "https://www.youtube.com/embed/EExSSotoj7E"
    },
    syntax: {
      id: "syntax",
      title: "Kotlin Syntax",
      description: "Kotlin syntax is very concise. Semicolons are optional, and the 'main' function is the entry point of every Kotlin program.",
      example: `fun main() {
  println("Hello world") // Print line
}`,
      video: "https://www.youtube.com/embed/Z9vO_I8OaYw"
    },
    variables: {
      id: "variables",
      title: "Kotlin Variables",
      description: "Kotlin uses two keywords to declare variables: 'val' for read-only variables (constants) and 'var' for mutable variables.",
      example: `val name = "John" // Immutable (cannot change)
var age = 25      // Mutable (can change)
age = 26`,
      video: "https://www.youtube.com/embed/li7_u_R_7Is"
    },
    data_types: {
      id: "data_types",
      title: "Kotlin Data Types",
      description: "Kotlin is statically typed. Common types include Int, Double, Float, Long, Short, Byte, Boolean, Char, and String.",
      example: `val myNum: Int = 5                // Integer
val myDouble: Double = 5.99      // Floating point
val myLetter: Char = 'D'         // Character
val myBoolean: Boolean = true    // Boolean`,
      video: "https://www.youtube.com/embed/P_mX_nS-z3A"
    },
    operators: {
      id: "operators",
      title: "Kotlin Operators",
      description: "Operators are used to perform operations on variables. Kotlin includes Arithmetic, Assignment, Comparison, and Logical operators.",
      example: `var sum = 100 + 50
val x = 10
val y = 5
println(x > y) // true`,
      video: "https://www.youtube.com/embed/9X5E_M97fKk"
    },
    when_condition: {
      id: "when",
      title: "Kotlin When",
      description: "In Kotlin, the 'when' expression replaces the 'switch' operator of other languages. It is much more powerful and concise.",
      example: `val day = 4
val result = when (day) {
  1 -> "Monday"
  2 -> "Tuesday"
  3 -> "Wednesday"
  4 -> "Thursday"
  else -> "Invalid day"
}
println(result)`,
      video: "https://www.youtube.com/embed/2-zCqR-A8tA"
    },
    // ---- قسم الكلاسات (Kotlin Classes) من الصورة الثانية ----
    oop: {
      id: "oop",
      title: "Kotlin OOP",
      description: "Object-Oriented Programming (OOP) is about creating objects that contain both data and functions. Kotlin fully supports OOP principles like Inheritance and Polymorphism.",
      example:` // OOP helps in keeping code DRY (Don't Repeat Yourself)`,
      video: "https://www.youtube.com/embed/L6mN6H2G9_A"
    },
    classes_objects: {
      id: "classes_objects",
      title: "Kotlin Classes/Objects",
      description: "A class is a blueprint for objects. An object is an instance of a class.",
      example: `class Car {
  var brand = ""
  var model = ""
  var year = 0
}

fun main() {
  val c1 = Car()
  c1.brand = "Ford"
  println(c1.brand)
}`,
      video: "https://www.youtube.com/embed/3IiaW8P_Q0E"
    },
    constructors: {
      id: "constructors",
      title: "Kotlin Constructors",
      description: "A constructor is a special function used to initialize objects. Kotlin has a primary constructor and one or more secondary constructors.",
      example: `class Person(val firstName: String, var age: Int)fun main() {
  val p1 = Person("Alice", 30)
  println(p1.firstName)
}`,
      video: "https://www.youtube.com/embed/v9C2M-I1j8U"
    },
    inheritance: {
      id: "inheritance",
      title: "Kotlin Inheritance",
      description: "Inheritance allows a class to derive properties and functions from another class. In Kotlin, use the 'open' keyword for the superclass.",
      example:` open class Parent {
  val x = 5
}

class Child: Parent() {
  fun printX() = println(x)
}`,
      video: "https://www.youtube.com/embed/t-6X9A_7iIk"
    }
  },



  mysql: {
    intro: {
      id: "intro",
      title: "MySQL Intro",
      description: "MySQL is a widely used relational database management system (RDBMS). It is free and open-source. MySQL is ideal for both small and large applications.",
      example: `-- MySQL is used to store data
-- It uses SQL (Structured Query Language)`,
      video: "https://www.youtube.com/embed/7S_tz1z_5bA"
    },
    rdbms: {
      id: "rdbms",
      title: "MySQL RDBMS",
      description: "RDBMS stands for Relational Database Management System. It is the basis for SQL, and for all modern database systems such as MS SQL Server, Oracle, and MySQL.",
      example: `-- Data is stored in objects called tables.
-- A table is a collection of related data entries.`,
      video: "https://www.youtube.com/embed/J7_9O6O7l3c"
    },
    // ---- قسم الاستعلامات (MySQL SQL) ----
    select: {
      id: "select",
      title: "MySQL SELECT",
      description: "The SELECT statement is used to select data from a database. The data returned is stored in a result table, called the result-set.",
      example: `SELECT customerName, city FROM customers;
-- To select all:
SELECT * FROM customers;`,
      video: "https://www.youtube.com/embed/yPu6qV5byu4"
    },
    where: {
      id: "where",
      title: "MySQL WHERE",
      description: "The WHERE clause is used to filter records. It is used to extract only those records that fulfill a specified condition.",
      example: `SELECT * FROM customers 
WHERE country = 'Algeria';`,
      video: "https://www.youtube.com/embed/S_vL_Wf62fQ"
    },
    insert_into: {
      id: "insert_into",
      title: "MySQL INSERT INTO",
      description: "The INSERT INTO statement is used to insert new records in a table.",
      example: `INSERT INTO customers (name, city)
VALUES ('Chayma', 'Algiers');`,
      video: "https://www.youtube.com/embed/2v_E9S_z3yU"
    },
    update: {
      id: "update",
      title: "MySQL UPDATE",
      description: "The UPDATE statement is used to modify the existing records in a table. Warning: Be careful with the WHERE clause!",
      example: `UPDATE customers
SET contactName = 'Juan', city = 'Frankfurt'
WHERE customerID = 1;`,
      video: "https://www.youtube.com/embed/fW_v_fW5I-E"
    },
    // ---- قسم إدارة البيانات (MySQL Database) من الصورة الثانية ----
    create_db: {
      id: "create_db",
      title: "MySQL Create DB",
      description: "The CREATE DATABASE statement is used to create a new SQL database.",
      example:` CREATE DATABASE libraryproject;`,
      video: "https://www.youtube.com/embed/K6L2v2D3e9o"
    },
    create_table: {
      id: "create_table",
      title: "MySQL Create Table",
      description: "The CREATE TABLE statement is used to create a new table in a database.",
      example:` CREATE TABLE users (
    id int,
    lastName varchar(255),
    firstName varchar(255)
);`,
      video: "https://www.youtube.com/embed/S_v_S_v_S_v"
    },
    primary_key: {
      id: "primary_key",
      title: "MySQL Primary Key",
      description: "The PRIMARY KEY constraint uniquely identifies each record in a table. Primary keys must contain UNIQUE values, and cannot contain NULL values.",
      example:` CREATE TABLE Orders (
    OrderID int NOT NULL,
    OrderNumber int NOT NULL,
    PRIMARY KEY (OrderID)
);`,
      video: "https://www.youtube.com/embed/v_K_v_K_v_K"
    },
    foreign_key: {
      id: "foreign_key",
      title: "MySQL Foreign Key",
      description: "A FOREIGN KEY is a field in one table, that refers to the PRIMARY KEY in another table.",
      example: `CREATE TABLE Orders (
    OrderID int NOT NULL,
    PersonID int,
    PRIMARY KEY (OrderID),
    FOREIGN KEY (PersonID) REFERENCES Persons(PersonID)
);`,
      video: "https://www.youtube.com/embed/H0Q0Q0Q0Q0"
    }
  },




  mongodb: {
    intro: {
      id: "intro",
      title: "MongoDB Intro",
      description: "MongoDB is a document-oriented NoSQL database used for high volume data storage. Instead of using tables and rows as in traditional relational databases, MongoDB makes use of collections and documents.",
      example:` // Data is stored in BSON format (Binary JSON)
{
  "title": "MongoDB Guide",
  "by": "Course Platform",
  "tags": ["NoSQL", "Database"]
}`,
      video: "https://www.youtube.com/embed/EE8ZTQ60puM"
    },
    get_started: {
      id: "get_started",
      title: "MongoDB Get Started",
      description: "To start using MongoDB, you can use MongoDB Atlas (a cloud database) or install MongoDB locally. You interact with it using the mongosh (MongoDB Shell).",
      example: `// Check version
mongosh --version`,
      video: "https://www.youtube.com/embed/pWbMrx5rVBE"
    },
    create_db: {
      id: "create_db",
      title: "MongoDB Create DB",
      description: "In MongoDB, a database is not actually created until it gets content! Use the 'use' command to create or switch to a database.",
      example: `use myNewDatabase`,
      video: "https://www.youtube.com/embed/ofme2o299Yw"
    },
    collection: {
      id: "collection",
      title: "MongoDB Collection",
      description: "A collection in MongoDB is similar to a table in RDBMS. It exists within a single database and contains documents.",
      example: `db.createCollection("users")`,
      video: "https://www.youtube.com/embed/S_vL_Wf62fQ"
    },
    insert: {
      id: "insert",
      title: "MongoDB Insert",
      description: "The insertOne() or insertMany() methods are used to add documents to a collection.",
      example: `db.users.insertOne({
  name: "Chayma",
  age: 25
})`,
      video: "https://www.youtube.com/embed/K6L2v2D3e9o"
    },
    find: {
      id: "find",
      title: "MongoDB Find",
      description: "To select data from a collection in MongoDB, we can use the find() method. It is equivalent to the SELECT statement in SQL.",
      example:` db.users.find({ name: "Chayma" })
// To find all:
db.users.find()`,
      video: "https://www.youtube.com/embed/yPu6qV5byu4"
    },
    update: {
      id: "update",
      title: "MongoDB Update",
      description: "To update an existing document, you can use the updateOne() or updateMany() methods.",
      example: `db.users.updateOne(
  { name: "Chayma" },
  { $set: { age: 26 } }
)`,
      video: "https://www.youtube.com/embed/fW_v_fW5I-E"
    },
    delete: {
      id: "delete",
      title: "MongoDB Delete",
      description: "To delete documents from a collection, use deleteOne() or deleteMany().",
      example: `db.users.deleteOne({ name: "Chayma" })`,
      video: "https://www.youtube.com/embed/S_v_S_v_S_v"
    },
    query_operators: {
      id: "query_operators",
      title: "MongoDB Query Operators",
      description: "Query operators provide ways to locate data within the database, such as $gt (greater than), $lt (less than), and $in.",
      example:` db.users.find({ age: { $gt: 18 } })`,
      video: "https://www.youtube.com/embed/2-zCqR-A8tA"
    },
    aggregations: {
      id: "aggregations",
      title: "MongoDB Aggregations",
      description: "Aggregations operations process data records and return computed results. It is used to group values from multiple documents together.",
      example:` db.orders.aggregate([
  { $match: { status: "A" } },
  { $group: { _id: "$cust_id", total: { $sum: "$amount" } } }
])`,
      video: "https://www.youtube.com/embed/K6L2v2D3e9o"
    }
  },



  c: {
    intro: {
      id: "intro",
      title: "C Intro",
      description: "C is a general-purpose programming language that has been around for a long time. It is very fast and allows low-level manipulation of memory through pointers.",
      example:` #include <stdio.h>

int main() {
  printf("Hello World!");
  return 0;
}`,
      video: "https://www.youtube.com/embed/irqbmMNs2Bo"
    },
    syntax: {
      id: "syntax",
      title: "C Syntax",
      description: "Every C statement ends with a semicolon (;). The 'main' function is where the execution starts. #include <stdio.h> is a header file library that lets us work with input and output functions.",
      example:` #include <stdio.h>

int main() {
  printf("C is powerful");
  return 0;
}`,
      video: "https://www.youtube.com/embed/KJgsSF67qoY"
    },
    variables: {
      id: "variables",
      title: "C Variables",
      description: "Variables are containers for storing data values. In C, you must declare the type of variable (int, float, char, etc.).",
      example: `int myNum = 15;            // Integer
float myFloatNum = 5.99;   // Floating point
char myLetter = 'D';       // Character`,
      video: "https://www.youtube.com/embed/yS8Mv5_36Y0"
    },
    // ---- قسم الدوال (C Functions) من الصورة الثانية ----
    functions: {
      id: "functions",
      title: "C Functions",
      description: "A function is a block of code which only runs when it is called. You can pass data, known as parameters, into a function.",
      example:` void myFunction() {
  printf("I just got executed!");
}

int main() {
  myFunction();
  return 0;
}`,
      video: "https://www.youtube.com/embed/pPB2nI_fPUM"
    },
    recursion: {
      id: "recursion",
      title: "C Recursion",
      description: "Recursion is the technique of making a function call itself. This technique provides a way to break complicated problems down into simple problems which are easier to solve.",
      example:` int sum(int k) {
  if (k > 0) {
    return k + sum(k - 1);
  } else {
    return 0;
  }
}`,
      video: "https://www.youtube.com/embed/mz6tAJMVmfM"
    },
    // ---- قسم الملفات (C Files) ----
    files: {
      id: "files",
      title: "C File Handling",
      description: "In C, you can create, open, read, and write to files by using the FILE pointer and functions like fopen(), fprintf(), and fclose().",
      example:` FILE *fptr;
fptr = fopen("filename.txt", "w");
fprintf(fptr, "Some text");
fclose(fptr);`,
      video: "https://www.youtube.com/embed/9X5E_M97fKk"
    },
    // ---- قسم الهياكل (C Structures) من الصورة الثالثة ----
    structures: {
      id: "structures",
      title: "C Structures (structs)",
      description: "Structures (also called structs) are a way to group several related variables into one place. Each variable in the structure is known as a member of the structure.",
      example: `struct MyStructure {
  int myNum;
  char myLetter;
};

struct MyStructure s1;
s1.myNum = 13;
s1.myLetter = 'B';`,
      video: "https://www.youtube.com/embed/i0ec8X_L7r0"
    },
    memory_management: {
      id: "memory",
      title: "C Memory Management",
      description: "C provides several functions for memory allocation and management. These are located in the <stdlib.h> header file and include malloc(), calloc(), realloc(), and free().",
      example:` int *ptr;
ptr = (int*) malloc(5 * sizeof(int)); // Dynamic allocation
if (ptr != NULL) {
  free(ptr); // Release memory
}`,
      video: "https://www.youtube.com/embed/xDMyJatIsHk"
    },
    debugging: {
      id: "debugging",
      title: "C Debugging",
      description: "Debugging is the process of finding and fixing errors in your code. Common tools for C include GDB (GNU Debugger) and using print statements to track variable values.",
      example:` // Use printf to debug:
printf("Value of x is: %d\\n", x);`,
      video: "https://www.youtube.com/embed/2u_u6_S2lXo"
    }
  },


  cpp: {
    intro: {
      id: "intro",
      title: "C++ Intro",
      description: "C++ is a cross-platform language that can be used to create high-performance applications. It was developed by Bjarne Stroustrup, as an extension to the C language.",
      example: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello World!";
  return 0;
}`,
      video: "https://www.youtube.com/embed/ZzaPdXTrSb8"
    },
    get_started: {
      id: "get_started",
      title: "C++ Get Started",
      description: "To start using C++, you need a text editor (like VS Code) and a C++ compiler (like GCC or Clang).",
      example:` // save as main.cpp
// compile: g++ main.cpp -o main`,
      video: "https://www.youtube.com/embed/1v_4dL8l8pQ"
    },
    user_input: {
      id: "user_input",
      title: "C++ User Input",
      description: "You have already learned that 'cout' is used to output values. Now we will use 'cin' to get user input.",
      example: `int x; 
cout << "Type a number: ";
cin >> x; // Get user input from keyboard
cout << "Your number is: " << x;`,
      video: "https://www.youtube.com/embed/pPB2nI_fPUM"
    },
    // ---- قسم الدوال المتقدمة (C++ Functions) من الصورة الثانية ----
    function_overloading: {
      id: "function_overloading",
      title: "C++ Function Overloading",
      description: "With function overloading, multiple functions can have the same name with different parameters.",
      example:` int plusFunc(int x, int y) { return x + y; }
double plusFunc(double x, double y) { return x + y; }`,
      video: "https://www.youtube.com/embed/v9C2M-I1j8U"
    },
    lambda: {
      id: "lambda",
      title: "C++ Lambda",
      description: "A lambda expression is a convenient way of defining an anonymous function object right at the location where it is invoked.",
      example: `auto greet = []() {
  cout << "Hello from Lambda!";
};
greet();`,
      video: "https://www.youtube.com/embed/mWgmBBz0y8c"
    },
    // ---- قسم الكلاسات (C++ Classes/OOP) من الصورة الثانية ----
    oop: {
      id: "oop",
      title: "C++ OOP",
      description: "OOP stands for Object-Oriented Programming. Procedural programming is about writing procedures or functions that perform operations on the data, while OOP is about creating objects.",
      example:` // OOP principles:
// 1. Inheritance
// 2. Polymorphism
// 3. Encapsulation
// 4. Abstraction`,
      video: "https://www.youtube.com/embed/L6mN6H2G9_A"
    },
    constructors: {
      id: "constructors",
      title: "C++ Constructors",
      description: "A constructor in C++ is a special method that is automatically called when an object of a class is created.",
      example: `class MyClass {
  public:
    MyClass() { // Constructor
      cout << "Hello World!";
    }
};`,
      video: "https://www.youtube.com/embed/3IiaW8P_Q0E"
    },
    encapsulation: {
      id: "encapsulation",
      title: "C++ Encapsulation",
      description: "The meaning of Encapsulation, is to make sure that 'sensitive' data is hidden from users. Use 'private' access specifier for this.",
      example: `class Employee {
  private:
    int salary; // Private attribute
  public:
    void setSalary(int s) { salary = s; }
    int getSalary() { return salary; }
};`,
      video: "https://www.youtube.com/embed/Cn7AkDb4pIU"
    },
    polymorphism: {
      id: "polymorphism",
      title: "C++ Polymorphism",
      description: "Polymorphism means 'many forms', and it occurs when we have many classes that are related to each other by inheritance.",
      example: `class Animal {
  public:
    void animalSound() { cout << "The animal makes a sound"; }
};
class Pig : public Animal {
  public:
    void animalSound() { cout << "The pig says: wee wee"; }
};`,
      video: "https://www.youtube.com/embed/2u_u6_S2lXo"},
    templates: {
      id: "templates",
      title: "C++ Templates",
      description: "Templates allow you to write generic code. You can create a single function or class to work with different data types.",
      example:` template <typename T>
T myMax(T x, T y) {
  return (x > y) ? x : y;
}`,
      video: "https://www.youtube.com/embed/xDMyJatIsHk"
    }
  }

};