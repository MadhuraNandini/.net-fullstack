
const API_URL = "https://dummyjson.com/users?limit=0";


const userContainer = document.getElementById("userContainer");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortFilter = document.getElementById("sortFilter");

const totalUsers = document.getElementById("totalUsers");
const maleCount = document.getElementById("maleCount");
const femaleCount = document.getElementById("femaleCount");

const statusMessage = document.getElementById("statusMessage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const departmentStats = document.getElementById("departmentStats");

const userModal = document.getElementById("userModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

const refreshBtn = document.getElementById("refreshBtn");



let allUsers = [];
let filteredUsers = [];

let currentPage = 1;

const usersPerPage = 10;



async function fetchUsers() {

    try {

        statusMessage.textContent = "Loading users...";

        userContainer.innerHTML = "";

        refreshBtn.disabled = true;

        const response = await fetch(API_URL);

      
        if (!response.ok) {
            throw new Error("Failed to fetch users!");
        }

        const data = await response.json();

       
        allUsers = data.users;

        if (!Array.isArray(allUsers)) {
            throw new Error("Invalid API response!");
        }

        currentPage = 1;

       
        displayStatistics();

        
        loadDepartments();

       
        applyFilters();

    }

    catch (error) {

        console.error("Error:", error);

        statusMessage.textContent =
            "Unable to load users. Please check your internet connection.";

        userContainer.innerHTML = "";

        totalUsers.textContent = "0";
        maleCount.textContent = "0";
        femaleCount.textContent = "0";

        departmentStats.innerHTML = "";

    }

    finally {

        refreshBtn.disabled = false;

    }

}



function displayStatistics() {

  
    totalUsers.textContent = allUsers.length;


    const males = allUsers.filter(user =>
        user.gender.toLowerCase() === "male"
    );

   
    const females = allUsers.filter(user =>
        user.gender.toLowerCase() === "female"
    );

    maleCount.textContent = males.length;

    femaleCount.textContent = females.length;


  

    const departments = {};

    allUsers.forEach(user => {

        const department = user.company.department;

        departments[department] =
            (departments[department] || 0) + 1;

    });

    departmentStats.innerHTML = "";

    Object.entries(departments).forEach(([department, count]) => {

        const item = document.createElement("div");

        item.className = "department-item";

        const name = document.createElement("span");

        name.textContent = department;

        const total = document.createElement("strong");

        total.textContent = count;

        item.append(name, total);

        departmentStats.appendChild(item);

    });

}


function loadDepartments() {

    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ];

    departmentFilter.innerHTML =
        '<option value="all">All Departments</option>';

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;

        option.textContent = department;

        departmentFilter.appendChild(option);

    });

}



function applyFilters() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const genderValue = genderFilter.value;

    const ageValue = ageFilter.value;

    const departmentValue = departmentFilter.value;

    const sortValue = sortFilter.value;


   

    filteredUsers = allUsers.filter(user => {

        const firstName = user.firstName.toLowerCase();

        const lastName = user.lastName.toLowerCase();

        
        const matchesSearch =
            firstName.includes(searchValue) ||
            lastName.includes(searchValue);

      
        const matchesGender =
            genderValue === "all" ||
            user.gender.toLowerCase() === genderValue;

        
        const matchesAge =
            ageValue === "all" ||
            (ageValue === "above" && user.age > 30) ||
            (ageValue === "below" && user.age < 30);

        const matchesDepartment =
            departmentValue === "all" ||
            user.company.department === departmentValue;

        return (
            matchesSearch &&
            matchesGender &&
            matchesAge &&
            matchesDepartment
        );

    });


   

    if (sortValue === "az") {

        filteredUsers.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

    }

    else if (sortValue === "za") {

        filteredUsers.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );

    }

    else if (sortValue === "ageAsc") {

        filteredUsers.sort((a, b) =>
            a.age - b.age
        );

    }

    else if (sortValue === "ageDesc") {

        filteredUsers.sort((a, b) =>
            b.age - a.age
        );

    }

   
    currentPage = 1;

    displayUsers();

}


function displayUsers() {

   
    userContainer.innerHTML = "";

    
    if (filteredUsers.length === 0) {

        statusMessage.textContent = "No users found!";

        pageNumber.textContent = "Page 0";

        prevBtn.disabled = true;

        nextBtn.disabled = true;

        return;

    }

    statusMessage.textContent =
        `Showing ${filteredUsers.length} users`;

    
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    const startIndex =
        (currentPage - 1) * usersPerPage;

    const endIndex =
        startIndex + usersPerPage;

    const currentUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );


   
    currentUsers.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";


        
        const image = document.createElement("img");

        image.src = user.image;

        image.alt = user.firstName + " profile";

        image.loading = "lazy";


       
        const name = document.createElement("h3");

        name.textContent =
            user.firstName + " " + user.lastName;


        
        const details = document.createElement("div");

        const information = [
            `User ID: ${user.id}`,
            `Age: ${user.age}`,
            `Gender: ${user.gender}`,
            `Email: ${user.email}`,
            `Phone: ${user.phone}`,
            `Address: ${user.address.address}, ${user.address.city}`,
            `Company: ${user.company.name}`
        ];


        information.forEach(info => {

            const paragraph = document.createElement("p");

            paragraph.textContent = info;

            details.appendChild(paragraph);

        });


        
        const viewButton = document.createElement("button");

        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", function() {

            showUserDetails(user.id);

        });


        
        card.append(
            image,
            name,
            details,
            viewButton
        );

        userContainer.appendChild(card);

    });


    
    pageNumber.textContent =
        `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;

}




prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

    }

});




nextBtn.addEventListener("click", function() {

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

    }

});


function showUserDetails(userId) {

    const user = allUsers.find(
        user => user.id === userId
    );

    if (!user) return;

    modalDetails.innerHTML = "";


    const image = document.createElement("img");

    image.src = user.image;

    image.alt = user.firstName + " profile";


  
    const heading = document.createElement("h2");

    heading.textContent =
        user.firstName + " " + user.lastName;


  
    const details = [

        `User ID: ${user.id}`,

        `First Name: ${user.firstName}`,

        `Last Name: ${user.lastName}`,

        `Age: ${user.age}`,

        `Gender: ${user.gender}`,

        `Email: ${user.email}`,

        `Phone: ${user.phone}`,

        `Address: ${user.address.address}, ${user.address.city}, ${user.address.state}, ${user.address.country}`,

        `Postal Code: ${user.address.postalCode}`,

        `Company: ${user.company.name}`,

        `Department: ${user.company.department}`,

        `Job Title: ${user.company.title}`,

        `University: ${user.university}`

    ];


    modalDetails.append(image, heading);


    details.forEach(info => {

        const paragraph = document.createElement("p");

        paragraph.textContent = info;

        modalDetails.appendChild(paragraph);

    });


    userModal.style.display = "flex";

}



closeModal.addEventListener("click", function() {

    userModal.style.display = "none";

});



userModal.addEventListener("click", function(event) {

    if (event.target === userModal) {

        userModal.style.display = "none";

    }

});


searchInput.addEventListener("input", function() {

    applyFilters();

});



genderFilter.addEventListener("change", function() {

    applyFilters();

});

ageFilter.addEventListener("change", function() {

    applyFilters();

});



departmentFilter.addEventListener("change", function() {

    applyFilters();

});




sortFilter.addEventListener("change", function() {

    applyFilters();

});




refreshBtn.addEventListener("click", function() {

    fetchUsers();

});


fetchUsers();
