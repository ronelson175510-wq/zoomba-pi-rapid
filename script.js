document.addEventListener("DOMContentLoaded", function () {
  function getGreeting() {
    const CompanyName = "Business";
    const CompanyNameSlice = CompanyName.slice(0,9);
    const now = new Date();
    const hour = now.getHours(); // 0-23

    if (hour < 12) {
      return "Good Morning, " + CompanyNameSlice + "..." + " !";
    } else if (hour < 18) {
      return "Good Afternoon, " + CompanyName + "!";
    } else if (hour < 22) {
      return "Good Evening, " + CompanyName + "!";
    } else {
      return "Good Night, " + CompanyName + "!";
    }
  }

  const greetingEl = document.getElementById("greeting");
  if (greetingEl) {
    greetingEl.textContent = getGreeting();
  }
});



//Balance js
function Balance() {
    const Orderamount = "0";
    const Amountleft = "0";
    const TotalAmount = Orderamount - Amountleft;

   if (TotalAmount < 1) {
    return "$0.00"; 
} else {
    return "Total amount";
}
} 

const balanceel = document.getElementById("balance");
  if (balanceel) {
    balanceel.textContent = Balance();
  }

  function PickForYou() {
    const UserName = "Jhon Michel!";
    const Message = "We pick for you,";
    return "" + Message + " " + UserName;
  }

const pickforyouel = document.getElementById("pickforyou");
  if (pickforyouel) {
    pickforyouel.textContent = PickForYou();
  }

//Sidemenu js 

function openNav() {
    document.getElementById("mySidenav").style.width = "350px";

  }

function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
  }

  //Notification js
  function Notfication() {
    const NotificationCount = 3;
    if (NotificationCount > 0) {
        return NotificationCount;
    } else {
        return "";
    }

    }

    const notificationel = document.getElementById("notification");
  if (notificationel) {
    notificationel.textContent = Notfication();
  }


  //Live chat sheet js
{
  const chatSheet = document.getElementById("liveChatSheet");
  const openChatBtn = document.getElementById("liveChatBtn");
  const closeChatBtn = document.getElementById("closeChatBtn");

  function LiveChat() {
    if (chatSheet) {
      chatSheet.classList.add("is-open");
    }
  }

  function CloseLiveChat() {
    if (chatSheet) {
      chatSheet.classList.remove("is-open");
    }
  }

  if (openChatBtn) {
    openChatBtn.addEventListener("click", function () {
      if (!chatSheet) return;
      if (chatSheet.classList.contains("is-open")) {
        CloseLiveChat();
      } else {
        LiveChat();
      }
    });
  }

  if (closeChatBtn) {
    closeChatBtn.addEventListener("click", CloseLiveChat);
  }
}

//Is Typing js 
const Chatinput = document.getElementById("Chatinput");
const IstypingResult = document.getElementById("IstypingResultbtn");

function Istyping() {
  if (Chatinput && IstypingResult) {
    IstypingResult.textContent = Chatinput.value.trim() ? "Is typing..." : "";
  }
}

if (Chatinput && IstypingResult) {
  Chatinput.addEventListener("input", Istyping);
  Istyping();
}

//Cart sheet js

function Opencart() {
    document.getElementById("Sidecart").style.width = "100%";

  }

function Closecart() {
    document.getElementById("Sidecart").style.width = "0";
  }

//Order tracker js

function Ordertracker (){
    const Order = 1;
    const Trackingorder = document.getElementById("Trackingplaceholder")
    if (Order === 1) {
        Trackingorder.textContent = "Track your order here";
    } else {
        Trackingorder.textContent = "No order here to track.";
    }
}

const Trackorderel = document.getElementById("Trackorder ")
if (Trackorderel) {
    Trackorderel.textContent = Ordertracker();
}

//Search sheet

function Opensearch() {
    document.getElementById("Searchsheet").style.width = "100%";

  }

function Closesearch() {
    document.getElementById("Searchsheet").style.width = "0";
  }

const productsFeed = document.getElementById("ProductsFeed");
const productsFeedStatus = document.getElementById("ProductsFeedStatus");

if (productsFeed && productsFeedStatus) {
  function loadPublishedProducts() {
    fetch("/api/products")
      .then(async function (response) {
        const products = await response.json();
        if (!response.ok) {
          throw new Error(products.error || "Could not load products.");
        }
        if (!Array.isArray(products)) {
          throw new Error("The products response was invalid.");
        }
        return products;
      })
      .then(function (products) {
        productsFeed.replaceChildren();

        if (products.length === 0) {
          productsFeedStatus.textContent = "No products have been published yet.";
          return;
        }

        products.forEach(function (product) {
          const currency = product.currency === "HTG" ? "HTG" : "USD";
          const locale = currency === "HTG" ? "fr-HT" : "en-US";
          const price = Number(product.price);
          if (!Number.isFinite(price)) {
            throw new Error("A product has an invalid price.");
          }

          const card = document.createElement("article");
          card.className = "Published-product-card";

          const imagePath = Array.isArray(product.imagePaths) ? product.imagePaths[0] : null;
          if (typeof imagePath === "string" && imagePath.startsWith("/uploads/")) {
            const image = document.createElement("img");
            image.src = imagePath;
            image.alt = product.name;
            card.appendChild(image);
          }

          const details = document.createElement("div");
          details.className = "Published-product-details";

          const name = document.createElement("h3");
          name.textContent = product.name;

          const category = document.createElement("p");
          category.textContent = product.category;

          const formattedPrice = document.createElement("p");
          formattedPrice.className = "Published-product-price";
          formattedPrice.textContent = new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency
          }).format(price);

          details.append(name, category, formattedPrice);
          card.appendChild(details);
          productsFeed.appendChild(card);
        });

        productsFeedStatus.textContent = products.length + (products.length === 1 ? " product" : " products");
      })
      .catch(function (error) {
        productsFeedStatus.textContent = "Could not load products: " + error.message;
        console.error("Product feed request failed:", error);
      });
  }

  loadPublishedProducts();
  window.addEventListener("focus", loadPublishedProducts);
}

//Frequently asked questions js


var coll = document.getElementsByClassName("collapsible");
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
}


//Change location js

function myFunction() {
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
        a = li[i].getElementsByTagName("a")[0];
        txtValue = a.textContent || a.innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            li[i].style.display = "";
        } else {
            li[i].style.display = "none";
        }
    }
}

const locationFilterToggle = document.getElementById("locationFilterToggle");
const locationFilter = document.getElementById("myLocation") || document.getElementById("locationFilter");

if (locationFilterToggle && locationFilter) {
  function toggleLocationFilter() {
    locationFilter.hidden = !locationFilter.hidden;
    locationFilterToggle.setAttribute("aria-expanded", String(!locationFilter.hidden));
  }

  locationFilterToggle.addEventListener("click", toggleLocationFilter);
  locationFilterToggle.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleLocationFilter();
    }
  });
}

