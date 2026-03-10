const express = require("express");
const path = require("path");
const { title } = require("process");

const app = express();

//set the view engine as ejs
app.set("view engine", "ejs");

//set the directory for the views
app.set("views", path.join(__dirname, "views"));

const products = [
  {
    id: 1,
    title: "Product 1",
  },
  {
    id: 2,
    title: "Product 2",
  },
  {
    id: 3,
    title: "Product 3",
  },
];

const customers = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@gmail.com",
    phone: "+1-555-234-5678",
    age: 28,
    city: "New York",
    country: "USA",
    status: "active",
    joinedDate: "2023-01-15",
    totalOrders: 12,
    totalSpent: 1240.50
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@yahoo.com",
    phone: "+1-555-876-5432",
    age: 34,
    city: "Los Angeles",
    country: "USA",
    status: "inactive",
    joinedDate: "2022-08-22",
    totalOrders: 5,
    totalSpent: 430.00
  },
  {
    id: 3,
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91-98765-43210",
    age: 25,
    city: "Mumbai",
    country: "India",
    status: "active",
    joinedDate: "2023-05-10",
    totalOrders: 20,
    totalSpent: 3200.75
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.d@outlook.com",
    phone: "+44-7911-123456",
    age: 30,
    city: "London",
    country: "UK",
    status: "active",
    joinedDate: "2021-11-03",
    totalOrders: 35,
    totalSpent: 5800.00
  },
  {
    id: 5,
    name: "Carlos Mendes",
    email: "carlos.m@gmail.com",
    phone: "+55-11-91234-5678",
    age: 42,
    city: "Sao Paulo",
    country: "Brazil",
    status: "pending",
    joinedDate: "2024-02-18",
    totalOrders: 2,
    totalSpent: 150.25
  }
];


app.get("/", (req, res) => {
  res.render("home", { title: "Home", products: products });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Page" });
});

app.get("/customer",(req , res)=>{
  res.render("customer", {title: 'Customer Page' , customers:customers})
})
const port = 3000;

app.listen(port, () => {
  console.log("server is running");
});
