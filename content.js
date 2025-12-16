console.log('[Bridge to Base] Extension loaded on:', window.location.href);

// Extract the coin address from the URL
function getCoinAddressFromUrl() {
  const url = window.location.href;
  const match = url.match(/pump\.fun\/coin\/([a-zA-Z0-9]+)/);
  console.log('[Bridge to Base] URL match result:', match);
  return match ? match[1] : null;
}

// Create the Bridge to Base button
function createBridgeButton(coinAddress) {
  const button = document.createElement('a');
  button.href = `https://bridge.flaunch.gg/bridge?token=${coinAddress}`;
  button.target = '_blank';
  button.rel = 'noopener noreferrer';
  button.className = 'bridge-to-base-btn';
  button.setAttribute('aria-label', 'Bridge to Base');
  
  // Base logo SVG
  const baseLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 111 111" fill="none" class="bridge-btn-icon">
    <path d="M54.921 110.034C85.359 110.034 110.034 85.402 110.034 55.017C110.034 24.6319 85.359 0 54.921 0C26.0432 0 2.35281 22.1714 0 50.3923H72.8467V59.6416H0C2.35281 87.8625 26.0432 110.034 54.921 110.034Z" fill="white"/>
  </svg>`;
  
  button.innerHTML = `${baseLogo}<span class="bridge-btn-text">Bridge to Base</span>`;
  
  console.log('[Bridge to Base] Created button element:', button);
  return button;
}

// Find the share button container and inject our button
function injectButton() {
  console.log('[Bridge to Base] Attempting to inject button...');
  
  const coinAddress = getCoinAddressFromUrl();
  if (!coinAddress) {
    console.log('[Bridge to Base] Could not find coin address in URL');
    return false;
  }
  console.log('[Bridge to Base] Coin address:', coinAddress);

  // Check if button already exists
  if (document.querySelector('.bridge-to-base-btn')) {
    console.log('[Bridge to Base] Button already exists, skipping');
    return true;
  }

  // Find the DESKTOP Share button specifically
  // The desktop button container has class "hidden ... md:flex" 
  // We need to find the Share button that's inside this desktop container
  
  // First, find the desktop container (hidden on mobile, flex on md+)
  const desktopContainer = document.querySelector('div.hidden.md\\:flex.flex-shrink-0.flex-col.gap-2');
  console.log('[Bridge to Base] Desktop container:', desktopContainer);
  
  let shareButton = null;
  
  if (desktopContainer) {
    // Find the Share button within the desktop container
    shareButton = desktopContainer.querySelector('button[aria-label="Share coin"]');
    console.log('[Bridge to Base] Share button in desktop container:', shareButton);
  }
  
  // Fallback: find all Share buttons and pick the one in the desktop section
  if (!shareButton) {
    const allShareButtons = document.querySelectorAll('button[aria-label="Share coin"]');
    console.log('[Bridge to Base] All share buttons found:', allShareButtons.length);
    
    for (const btn of allShareButtons) {
      // Check if this button is inside a desktop-visible container
      // Desktop container has "md:flex" and "hidden" in its class hierarchy
      let parent = btn.parentElement;
      let isDesktop = false;
      
      while (parent) {
        const classes = parent.className || '';
        console.log('[Bridge to Base] Checking parent classes:', classes);
        
        // Desktop section: has both "hidden" and "md:flex" 
        if (classes.includes('md:flex') && classes.includes('hidden') && classes.includes('flex-col')) {
          isDesktop = true;
          break;
        }
        // Mobile section: has "md:hidden" - skip this one
        if (classes.includes('md:hidden')) {
          console.log('[Bridge to Base] Skipping mobile share button');
          break;
        }
        parent = parent.parentElement;
      }
      
      if (isDesktop) {
        shareButton = btn;
        console.log('[Bridge to Base] Found desktop share button:', btn);
        break;
      }
    }
  }
  
  if (shareButton) {
    console.log('[Bridge to Base] Share button found:', shareButton);
    console.log('[Bridge to Base] Share button parent:', shareButton.parentElement);
    console.log('[Bridge to Base] Share button parent classes:', shareButton.parentElement?.className);
    
    const buttonContainer = shareButton.parentElement;
    if (buttonContainer) {
      const bridgeButton = createBridgeButton(coinAddress);
      // Insert before the share button
      buttonContainer.insertBefore(bridgeButton, shareButton);
      console.log('[Bridge to Base] ✅ Button injected successfully into desktop section!');
      return true;
    } else {
      console.log('[Bridge to Base] ❌ Button container not found');
    }
  } else {
    console.log('[Bridge to Base] ❌ Desktop share button not found yet');
    
    // Debug: log what we can find
    const allShareBtns = document.querySelectorAll('button[aria-label="Share coin"]');
    console.log('[Bridge to Base] Total Share buttons:', allShareBtns.length);
    allShareBtns.forEach((btn, i) => {
      console.log(`[Bridge to Base] Share button ${i}:`, btn, 'Parent:', btn.parentElement?.className);
    });
  }
  
  return false;
}

// Retry injection with MutationObserver for dynamic content
function initializeExtension() {
  console.log('[Bridge to Base] Initializing extension...');
  
  // Try immediate injection
  if (injectButton()) {
    return;
  }

  // Also try with delays for React hydration
  const delays = [100, 500, 1000, 2000, 3000, 5000];
  delays.forEach(delay => {
    setTimeout(() => {
      if (!document.querySelector('.bridge-to-base-btn')) {
        console.log(`[Bridge to Base] Retry after ${delay}ms...`);
        injectButton();
      }
    }, delay);
  });

  // Set up observer for dynamic content loading
  console.log('[Bridge to Base] Setting up MutationObserver...');
  const observer = new MutationObserver((mutations, obs) => {
    if (injectButton()) {
      console.log('[Bridge to Base] Button injected via MutationObserver');
      obs.disconnect();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Timeout after 30 seconds
  setTimeout(() => {
    console.log('[Bridge to Base] Observer timeout reached');
    observer.disconnect();
  }, 30000);
}

// Run when DOM is ready
console.log('[Bridge to Base] Document readyState:', document.readyState);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[Bridge to Base] DOMContentLoaded fired');
    initializeExtension();
  });
} else {
  initializeExtension();
}

// Also handle URL changes for SPA navigation
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    console.log('[Bridge to Base] URL changed from', lastUrl, 'to', url);
    lastUrl = url;
    // Remove existing button on navigation
    const existingBtn = document.querySelector('.bridge-to-base-btn');
    if (existingBtn) {
      existingBtn.remove();
      console.log('[Bridge to Base] Removed existing button');
    }
    // Re-inject if on a coin page
    if (url.includes('/coin/')) {
      console.log('[Bridge to Base] On coin page, re-initializing after delay...');
      setTimeout(initializeExtension, 500);
    }
  }
}).observe(document, { subtree: true, childList: true });

