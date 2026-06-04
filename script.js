const bookmarkName = document.getElementById("bookmark-name");
const bookmarkUrl = document.getElementById("bookmark-url");
const bookmarkBtn = document.getElementById("add-bookmark");
const bookmarkList = document.getElementById("bookmark-list");

document.addEventListener("DOMContentLoaded", loadBookmarks)


bookmarkBtn.addEventListener("click", function () {
  const name = bookmarkName.value.trim();
  const url = bookmarkUrl.value.trim();

  if(!name||!url) {
    alert("Please enter both name and URL.");
    return;
  } else {
    if(!url.startswith("http://") && !url.startswith("https://")){
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }

    addBookmark(name,url);
    saveBookmark(name,url);
    bookmarkName.value = "";
    bookmarkUrl.value = "";
  }
});

function addBookmark(name,url){
  const li = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    bookmarkList.removeChild(li);
    removeBookmarkFromStorage(name,url);
  });

  li.appendChild(link);
  li.appendChild(removeButton);

  bookmarkList.appendChild(li);
}

function getBookmarkFromStorage() {
  const bookmarks = localStorage.getItem("bookmarks");
  return bookmarks ? JSON.parse(bookmarks) : [];
}

function saveBookmark(name,url){
  const bookmarks = getBookmarkFromStorage();
  bookmarks.push({name,url});
  localStorage.setItem("bookmarks",JSON.stringify(bookmarks));
}

function loadBookmarks() {
  const bookmarks = getBookmarkFromStorage();
  bookmarks = bookmarks.forEach((bookmark) => addBookmark(bookmark.name, bookmark.url));
}

function removeBookmarkFromStorage(name,url) {
  const bookmarks = getBookmarkFromStorage();
  bookmarks = bookmarks.filter((bookmark) => bookmark.name !== name || bookmark.url !== url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}