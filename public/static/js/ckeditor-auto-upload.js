// CKEditor Automatic Image Upload Script - Debug Version
console.log('=== CKEditor Auto Upload Script Loaded ===');

// Simple test function
function testFunction() {
    console.log('Test function called successfully');
    alert('CKEditor script is working!');
}

// Check if CKEditor exists
if (typeof CKEDITOR !== 'undefined') {
    console.log('✅ CKEditor found');
    
    // Wait for any CKEditor instance to be ready
    CKEDITOR.on('instanceReady', function(evt) {
        console.log('✅ CKEditor instance ready:', evt.editor.name);
        
        // Add a simple paste handler
        evt.editor.on('paste', function(evt) {
            console.log('🎯 Paste event detected!');
            console.log('Paste data:', evt.data);
            
            // Check if there are images
            var html = evt.data.dataValue;
            if (html && html.includes('<img')) {
                console.log('🖼️ Images found in pasted content!');
                console.log('HTML content:', html);
                
                // For now, just log what we found
                var tempDiv = document.createElement('div');
                tempDiv.innerHTML = html;
                var images = tempDiv.querySelectorAll('img');
                
                console.log('Found', images.length, 'images:');
                images.forEach(function(img, index) {
                    console.log('Image', index + 1, ':', img.src);
                });
                
                // Don't cancel the paste for now, just observe
                console.log('✅ Paste event completed normally');
            }
        });
    });
    
    console.log('✅ CKEditor event handlers set up');
} else {
    console.log('❌ CKEditor not found');
}

// Add a global test function
window.testCKEditor = testFunction;

console.log('=== Script setup complete ===');
