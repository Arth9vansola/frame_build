# Selenium Automation Integration Guide

## Frame CSS Classes Reference

All frames follow a predictable naming pattern for easy Selenium selection:

### Main Frame
```
Outer: .frame-main
Wrapper: .wrapper-main
```

### Child Frames
```
Outer: .frame-[ID]
Wrapper: .wrapper-[ID]
```

Example for frame-1:
```
Outer: .frame-frame-1
Wrapper: .wrapper-frame-1
```

---

## Selenium Python Examples

### 1. Basic Frame Selection

```python
from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("https://your-deployed-url.vercel.app")

# Select main frame
main_frame = driver.find_element(By.CLASS_NAME, "frame-main")

# Select first child frame
frame_1 = driver.find_element(By.CLASS_NAME, "frame-frame-1")

# Select wrapper inside frame
wrapper_1 = driver.find_element(By.CLASS_NAME, "wrapper-frame-1")
```

### 2. Add Frames Dynamically

```python
# Click "Add Frame to Main"
add_main = driver.find_element(By.XPATH, 
    "//div[@class='frame-main']//button[contains(text(), 'Add Frame to Main')]")
add_main.click()

# Wait for frame to appear
time.sleep(1)

# Find newly added frame
new_frame = driver.find_element(By.CLASS_NAME, "frame-frame-1")
```

### 3. Add Child Frames

```python
# Find parent frame
parent = driver.find_element(By.CLASS_NAME, "frame-frame-1")

# Find add button within parent
add_child = parent.find_element(By.XPATH, ".//button[contains(text(), 'Add Child Frame')]")
add_child.click()

# Wait and verify
time.sleep(1)
child = driver.find_element(By.CLASS_NAME, "frame-frame-2")
```

### 4. Remove Frames

```python
# Find frame to remove
frame = driver.find_element(By.CLASS_NAME, "frame-frame-1")

# Find remove button within frame
remove_btn = frame.find_element(By.XPATH, ".//button[contains(text(), 'Remove')]")
remove_btn.click()

# Verify it's gone
try:
    driver.find_element(By.CLASS_NAME, "frame-frame-1")
    print("ERROR: Frame still exists")
except:
    print("✓ Frame removed successfully")
```

### 5. Export and Verify Structure

```python
# Click export button
export_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Export Structure')]")
export_btn.click()

# Check console for JSON
# Switch to logs and parse structure
```

### 6. Reset All Frames

```python
# Click reset button
reset_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Reset All')]")
reset_btn.click()

time.sleep(1)

# Verify main frame is empty
main = driver.find_element(By.CLASS_NAME, "frame-main")
children = main.find_elements(By.XPATH, ".//*[contains(@class, 'frame-')]")
# Should only find main itself
assert len(children) == 1, "Frame not properly reset"
```

---

## Complete Test Suite Example

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

class FrameBuilderTests:
    def __init__(self, url):
        self.driver = webdriver.Chrome()
        self.url = url
        self.wait = WebDriverWait(self.driver, 10)

    def setUp(self):
        """Open app and reset"""
        self.driver.get(self.url)
        self.reset_all()
        
    def tearDown(self):
        """Close driver"""
        self.driver.quit()

    def reset_all(self):
        """Reset all frames"""
        reset_btn = self.driver.find_element(By.XPATH, 
            "//button[contains(text(), 'Reset All')]")
        reset_btn.click()
        time.sleep(1)

    def add_frame_to_main(self):
        """Add a frame to main"""
        btn = self.driver.find_element(By.XPATH, 
            "//button[contains(text(), 'Add Frame to Main')]")
        btn.click()
        time.sleep(0.5)

    def add_child_frame(self, parent_class):
        """Add child to specific frame"""
        parent = self.driver.find_element(By.CLASS_NAME, parent_class)
        btn = parent.find_element(By.XPATH, 
            ".//button[contains(text(), 'Add Child Frame')]")
        btn.click()
        time.sleep(0.5)

    def test_add_frame(self):
        """Test adding frames"""
        print("Testing: Add frame to main")
        self.add_frame_to_main()
        
        frame = self.driver.find_element(By.CLASS_NAME, "frame-frame-1")
        assert frame, "Frame 1 not found"
        print("✓ Frame added successfully")

    def test_nested_frames(self):
        """Test nested frame structure"""
        print("Testing: Nested frames")
        
        # Add first level
        self.add_frame_to_main()
        
        # Add second level
        self.add_child_frame("frame-frame-1")
        
        # Add third level
        self.add_child_frame("frame-frame-2")
        
        # Verify all exist
        f1 = self.driver.find_element(By.CLASS_NAME, "frame-frame-1")
        f2 = self.driver.find_element(By.CLASS_NAME, "frame-frame-2")
        f3 = self.driver.find_element(By.CLASS_NAME, "frame-frame-3")
        
        assert f1 and f2 and f3, "Nested frames not created"
        print("✓ Nested frames created successfully")

    def test_remove_frame(self):
        """Test removing frames"""
        print("Testing: Remove frame")
        
        # Add frame
        self.add_frame_to_main()
        
        # Remove it
        frame = self.driver.find_element(By.CLASS_NAME, "frame-frame-1")
        remove_btn = frame.find_element(By.XPATH, ".//button[contains(text(), 'Remove')]")
        remove_btn.click()
        time.sleep(0.5)
        
        # Verify removed
        try:
            self.driver.find_element(By.CLASS_NAME, "frame-frame-1")
            print("✗ Frame still exists after removal")
        except:
            print("✓ Frame removed successfully")

    def test_multiple_siblings(self):
        """Test multiple frames at same level"""
        print("Testing: Multiple siblings")
        
        # Add 3 frames to main
        for i in range(3):
            self.add_frame_to_main()
            time.sleep(0.3)
        
        # Verify all exist
        f1 = self.driver.find_element(By.CLASS_NAME, "frame-frame-1")
        f2 = self.driver.find_element(By.CLASS_NAME, "frame-frame-2")
        f3 = self.driver.find_element(By.CLASS_NAME, "frame-frame-3")
        
        assert f1 and f2 and f3, "Sibling frames not created"
        print("✓ Multiple siblings created successfully")

    def run_all_tests(self):
        """Run all test cases"""
        print("\n=== Starting Frame Builder Tests ===\n")
        
        try:
            self.setUp()
            self.test_add_frame()
            
            self.reset_all()
            self.test_nested_frames()
            
            self.reset_all()
            self.test_remove_frame()
            
            self.reset_all()
            self.test_multiple_siblings()
            
            print("\n=== All Tests Passed! ✓ ===\n")
        
        except Exception as e:
            print(f"\n✗ Test Failed: {e}\n")
        
        finally:
            self.tearDown()


# Run tests
if __name__ == "__main__":
    # Change URL to your deployed Vercel URL
    tests = FrameBuilderTests("https://dynamic-frame-builder.vercel.app")
    tests.run_all_tests()
```

---

## XPath Locators Quick Reference

| Action | XPath |
|--------|-------|
| Add Frame to Main | `//button[contains(text(), 'Add Frame to Main')]` |
| Add Child Frame | `.//button[contains(text(), 'Add Child Frame')]` |
| Remove Frame | `.//button[contains(text(), 'Remove')]` |
| Export Structure | `//button[contains(text(), 'Export Structure')]` |
| Reset All | `//button[contains(text(), 'Reset All')]` |
| Frame by ID | `//div[@class='frame-frame-1']` |
| Wrapper by ID | `//div[@class='wrapper-frame-1']` |

---

## CSS Selectors Quick Reference

```css
/* Main */
.frame-main
.wrapper-main

/* Specific frame */
.frame-frame-1
.wrapper-frame-1

/* All frames */
[class^="frame-"]

/* All wrappers */
[class^="wrapper-"]
```

---

## Waits and Timeouts

```python
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Wait for element
element = WebDriverWait(driver, 10).until(
    EC.presence_of_element_located((By.CLASS_NAME, "frame-frame-1"))
)

# Wait for visibility
element = WebDriverWait(driver, 10).until(
    EC.visibility_of_element_located((By.CLASS_NAME, "frame-frame-1"))
)

# Wait for element to be clickable
button = WebDriverWait(driver, 10).until(
    EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'Add Frame to Main')]"))
)
button.click()
```

---

## Debugging Tips

### Print all frame classes
```python
all_frames = driver.find_elements(By.XPATH, "//*[contains(@class, 'frame-')]")
for frame in all_frames:
    print(frame.get_attribute("class"))
```

### Get frame count
```python
frames = driver.find_elements(By.XPATH, "//*[contains(@class, 'frame-')]")
print(f"Total frames: {len(frames)}")
```

### Inspect element
```python
element = driver.find_element(By.CLASS_NAME, "frame-frame-1")
print(element.get_attribute("outerHTML"))
```

### Get text content
```python
element = driver.find_element(By.CLASS_NAME, "frame-frame-1")
print(element.text)
```

---

## Tips for Reliable Automation

1. **Always wait** - Use WebDriverWait for dynamic content
2. **Use unique identifiers** - Frame IDs are unique, use them
3. **Start fresh** - Click reset between test cases
4. **Handle timeouts** - Add try/except for element checks
5. **Check console** - Use export feature to verify structure
6. **Take screenshots** - `driver.save_screenshot('frame.png')`
7. **Use waits** - Don't use sleep() unless necessary

---

## Common Issues

### Issue: "stale element reference"
**Solution:** Re-find element after page changes
```python
# DON'T: Store reference then click button
element = driver.find_element(By.CLASS_NAME, "frame-frame-1")
button.click()  # Page changes
element.text  # ERROR: Stale element

# DO: Re-find after changes
element = driver.find_element(By.CLASS_NAME, "frame-frame-1")
button.click()
element = driver.find_element(By.CLASS_NAME, "frame-frame-1")  # Re-find
element.text  # OK
```

### Issue: "no such element"
**Solution:** Wait for element
```python
# DON'T:
element = driver.find_element(By.CLASS_NAME, "frame-frame-2")

# DO:
wait = WebDriverWait(driver, 10)
element = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "frame-frame-2")))
```

### Issue: "element not interactable"
**Solution:** Wait for visibility and scrolling
```python
wait = WebDriverWait(driver, 10)
element = wait.until(EC.visibility_of_element_located((By.CLASS_NAME, "frame-frame-1")))
driver.execute_script("arguments[0].scroll Into View();", element)
element.click()
```

---

Happy automation! 🚀
