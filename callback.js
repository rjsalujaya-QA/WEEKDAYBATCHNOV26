
// Step 1: Global variable declaration
let browser = "Chrome";

// Step 2: Function that accepts callback
function checkBrowserVersion(callback) {

    // Step 3: Use setTimeout to create a 2-second delay
    setTimeout(() => {

        // Step 4: Call the callback and pass browser value
        callback(browser);

    }, 2000);
}

// Step 5: Create callback function
function printBrowserVersion(version) {
    console.log("Browser version using callback: " + version);
}

// Step 6: Call the function and pass callback
checkBrowserVersion(printBrowserVersion);
