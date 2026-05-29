# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DownUploadFiles.spec.ts >> Multiple file upload
- Location: tests\DownUploadFiles.spec.ts:161:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.setInputFiles: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('Upload file')

```

# Page snapshot

```yaml
- generic [ref=e16]:
  - banner [ref=e17]:
    - generic [ref=e23]:
      - heading "Automation Testing Practice" [level=1] [ref=e25]
      - paragraph [ref=e27]: For Selenium, Cypress & Playwright
  - list [ref=e34]:
    - listitem [ref=e35]:
      - link "Home" [ref=e36] [cursor=pointer]:
        - /url: http://testautomationpractice.blogspot.com/
    - listitem [ref=e37]:
      - link "Udemy Courses" [ref=e38] [cursor=pointer]:
        - /url: https://www.pavanonlinetrainings.com/#udemy
    - listitem [ref=e39]:
      - link "Online Trainings" [ref=e40] [cursor=pointer]:
        - /url: https://www.pavanonlinetrainings.com/
    - listitem [ref=e41]:
      - link "Blog" [ref=e42] [cursor=pointer]:
        - /url: https://www.pavantestingtools.com/
    - listitem [ref=e43]:
      - link "PlaywrightPractice" [ref=e44] [cursor=pointer]:
        - /url: https://testautomationpractice.blogspot.com/p/playwrightpractice.html
  - generic [ref=e48]:
    - generic:
      - generic [ref=e58]:
        - generic [ref=e59]:
          - generic [ref=e64]:
            - heading "GUI Elements" [level=3] [ref=e65]:
              - link "GUI Elements" [ref=e66] [cursor=pointer]:
                - /url: https://testautomationpractice.blogspot.com/2018/09/automation-form.html
            - generic [ref=e67]:
              - generic [ref=e68]:
                - generic [ref=e69]: "Name:"
                - textbox "Enter Name" [ref=e70]
                - generic [ref=e71]: "Email:"
                - textbox "Enter EMail" [ref=e72]
                - generic [ref=e73]: "Phone:"
                - textbox "Enter Phone" [ref=e74]
              - generic [ref=e75]:
                - generic [ref=e76]: "Address:"
                - textbox "Address:" [ref=e77]
              - generic [ref=e78]:
                - generic [ref=e79]: "Gender:"
                - generic [ref=e80]:
                  - radio "Male" [ref=e81]
                  - generic [ref=e82]: Male
                - generic [ref=e83]:
                  - radio "Female" [ref=e84]
                  - generic [ref=e85]: Female
              - generic [ref=e86]:
                - generic [ref=e87]: "Days:"
                - generic [ref=e88]:
                  - checkbox "Sunday" [ref=e89]
                  - generic [ref=e90]: Sunday
                - generic [ref=e91]:
                  - checkbox "Monday" [ref=e92]
                  - generic [ref=e93]: Monday
                - generic [ref=e94]:
                  - checkbox "Tuesday" [ref=e95]
                  - generic [ref=e96]: Tuesday
                - generic [ref=e97]:
                  - checkbox "Wednesday" [ref=e98]
                  - generic [ref=e99]: Wednesday
                - generic [ref=e100]:
                  - checkbox "Thursday" [ref=e101]
                  - generic [ref=e102]: Thursday
                - generic [ref=e103]:
                  - checkbox "Friday" [ref=e104]
                  - generic [ref=e105]: Friday
                - generic [ref=e106]:
                  - checkbox "Saturday" [ref=e107]
                  - generic [ref=e108]: Saturday
              - generic [ref=e109]:
                - generic [ref=e110]: "Country:"
                - combobox "Country:" [ref=e111]:
                  - option "United States" [selected]
                  - option "Canada"
                  - option "United Kingdom"
                  - option "Germany"
                  - option "France"
                  - option "Australia"
                  - option "Japan"
                  - option "China"
                  - option "Brazil"
                  - option "India"
              - generic [ref=e112]:
                - generic [ref=e113]: "Colors:"
                - listbox "Colors:" [ref=e114]:
                  - option "Red" [ref=e115]
                  - option "Blue" [ref=e116]
                  - option "Green" [ref=e117]
                  - option "Yellow" [ref=e118]
                  - option "Red" [ref=e119]
                  - option "White" [ref=e120]
                  - option "Green" [ref=e121]
              - generic [ref=e122]:
                - generic [ref=e123]: "Sorted List:"
                - listbox "Sorted List:" [ref=e124]:
                  - option "Cat" [ref=e125]
                  - option "Cheetah" [ref=e126]
                  - option "Deer" [ref=e127]
                  - option "Dog" [ref=e128]
                  - option "Elephant" [ref=e129]
                  - option "Fox" [ref=e130]
                  - option "Giraffe" [ref=e131]
                  - option "Lion" [ref=e132]
                  - option "Rabbit" [ref=e133]
                  - option "Zebra" [ref=e134]
              - paragraph [ref=e135]:
                - text: "Date Picker 1 (mm/dd/yyyy):"
                - textbox [ref=e136]
              - paragraph [ref=e137]:
                - text: "Date Picker 2 (dd/mm/yyyy) :"
                - textbox [ref=e138]
              - generic [ref=e139]: "Date Picker 3: (Select a Date Range)"
              - generic [ref=e140]:
                - textbox [ref=e141]:
                  - /placeholder: Start Date
                - generic [ref=e142]: to
                - textbox [ref=e143]:
                  - /placeholder: End Date
                - button "Submit" [ref=e144] [cursor=pointer]
          - link "Home" [ref=e148] [cursor=pointer]:
            - /url: https://testautomationpractice.blogspot.com/
          - generic [ref=e150]:
            - text: "Subscribe to:"
            - link "Posts (Atom)" [ref=e151] [cursor=pointer]:
              - /url: https://testautomationpractice.blogspot.com/feeds/posts/default
        - generic [ref=e152]:
          - heading "Upload Files" [level=2] [ref=e153]
          - generic [ref=e154]:
            - generic [ref=e155]:
              - button "Choose File" [ref=e156]
              - button "Upload Single File" [ref=e157] [cursor=pointer]
            - paragraph
            - generic [ref=e158]:
              - button "Choose File" [ref=e159]
              - button "Upload Multiple Files" [active] [ref=e160] [cursor=pointer]
            - paragraph [ref=e161]:
              - text: "Multiple files selected:"
              - text: "Test1.txt, Size: 70 bytes, Type: text/plain"
              - text: "Test2.txt, Size: 70 bytes, Type: text/plain"
        - generic [ref=e162]:
          - heading "Static Web Table" [level=2] [ref=e163]
          - table [ref=e165]:
            - rowgroup [ref=e166]:
              - row "BookName Author Subject Price" [ref=e167]:
                - columnheader "BookName" [ref=e168]
                - columnheader "Author" [ref=e169]
                - columnheader "Subject" [ref=e170]
                - columnheader "Price" [ref=e171]
              - row "Learn Selenium Amit Selenium 300" [ref=e172]:
                - cell "Learn Selenium" [ref=e173]
                - cell "Amit" [ref=e174]
                - cell "Selenium" [ref=e175]
                - cell "300" [ref=e176]
              - row "Learn Java Mukesh Java 500" [ref=e177]:
                - cell "Learn Java" [ref=e178]
                - cell "Mukesh" [ref=e179]
                - cell "Java" [ref=e180]
                - cell "500" [ref=e181]
              - row "Learn JS Animesh Javascript 300" [ref=e182]:
                - cell "Learn JS" [ref=e183]
                - cell "Animesh" [ref=e184]
                - cell "Javascript" [ref=e185]
                - cell "300" [ref=e186]
              - row "Master In Selenium Mukesh Selenium 3000" [ref=e187]:
                - cell "Master In Selenium" [ref=e188]
                - cell "Mukesh" [ref=e189]
                - cell "Selenium" [ref=e190]
                - cell "3000" [ref=e191]
              - row "Master In Java Amod JAVA 2000" [ref=e192]:
                - cell "Master In Java" [ref=e193]
                - cell "Amod" [ref=e194]
                - cell "JAVA" [ref=e195]
                - cell "2000" [ref=e196]
              - row "Master In JS Amit Javascript 1000" [ref=e197]:
                - cell "Master In JS" [ref=e198]
                - cell "Amit" [ref=e199]
                - cell "Javascript" [ref=e200]
                - cell "1000" [ref=e201]
        - generic [ref=e202]:
          - heading "Dynamic Web Table" [level=2] [ref=e203]
          - generic [ref=e204]:
            - table [ref=e205]:
              - rowgroup [ref=e206]:
                - row "Name Network (Mbps) CPU (%) Disk (MB/s) Memory (MB)" [ref=e207]:
                  - columnheader "Name" [ref=e208]
                  - columnheader "Network (Mbps)" [ref=e209]
                  - columnheader "CPU (%)" [ref=e210]
                  - columnheader "Disk (MB/s)" [ref=e211]
                  - columnheader "Memory (MB)" [ref=e212]
              - rowgroup [ref=e213]:
                - row "System 3.1 Mbps 5.3% 0.80 MB/s 87.6 MB" [ref=e214]:
                  - cell "System" [ref=e215]
                  - cell "3.1 Mbps" [ref=e216]
                  - cell "5.3%" [ref=e217]
                  - cell "0.80 MB/s" [ref=e218]
                  - cell "87.6 MB" [ref=e219]
                - row "Chrome 4.2 Mbps 0.6% 0.71 MB/s 56.9 MB" [ref=e220]:
                  - cell "Chrome" [ref=e221]
                  - cell "4.2 Mbps" [ref=e222]
                  - cell "0.6%" [ref=e223]
                  - cell "0.71 MB/s" [ref=e224]
                  - cell "56.9 MB" [ref=e225]
                - row "Internet Explorer 6.1 Mbps 8.9% 0.34 MB/s 98.5 MB" [ref=e226]:
                  - cell "Internet Explorer" [ref=e227]
                  - cell "6.1 Mbps" [ref=e228]
                  - cell "8.9%" [ref=e229]
                  - cell "0.34 MB/s" [ref=e230]
                  - cell "98.5 MB" [ref=e231]
                - row "Firefox 4.6 Mbps 9.7% 0.26 MB/s 48.6 MB" [ref=e232]:
                  - cell "Firefox" [ref=e233]
                  - cell "4.6 Mbps" [ref=e234]
                  - cell "9.7%" [ref=e235]
                  - cell "0.26 MB/s" [ref=e236]
                  - cell "48.6 MB" [ref=e237]
            - generic [ref=e238]:
              - paragraph [ref=e239]:
                - text: "CPU load of Chrome process:"
                - strong [ref=e240]: 0.6%
              - paragraph [ref=e241]:
                - text: "Memory Size of Firefox process:"
                - strong [ref=e242]: 48.6 MB
              - paragraph [ref=e243]:
                - text: "Network speed of Chrome process:"
                - strong [ref=e244]: 4.2 Mbps
              - paragraph [ref=e245]:
                - text: "Disk space of Firefox process:"
                - strong [ref=e246]: 0.26 MB/s
        - generic [ref=e247]:
          - heading "Pagination Web Table" [level=2] [ref=e248]
          - generic [ref=e250]:
            - table [ref=e251]:
              - rowgroup [ref=e252]:
                - row "ID Name Price Select" [ref=e253]:
                  - columnheader "ID" [ref=e254]
                  - columnheader "Name" [ref=e255]
                  - columnheader "Price" [ref=e256]
                  - columnheader "Select" [ref=e257]
              - rowgroup [ref=e258]:
                - row "1 Smartphone $10.99" [ref=e259]:
                  - cell "1" [ref=e260]
                  - cell "Smartphone" [ref=e261]
                  - cell "$10.99" [ref=e262]
                  - cell [ref=e263]:
                    - checkbox [ref=e264]
                - row "2 Laptop $19.99" [ref=e265]:
                  - cell "2" [ref=e266]
                  - cell "Laptop" [ref=e267]
                  - cell "$19.99" [ref=e268]
                  - cell [ref=e269]:
                    - checkbox [ref=e270]
                - row "3 Tablet $5.99" [ref=e271]:
                  - cell "3" [ref=e272]
                  - cell "Tablet" [ref=e273]
                  - cell "$5.99" [ref=e274]
                  - cell [ref=e275]:
                    - checkbox [ref=e276]
                - row "4 Smartwatch $7.99" [ref=e277]:
                  - cell "4" [ref=e278]
                  - cell "Smartwatch" [ref=e279]
                  - cell "$7.99" [ref=e280]
                  - cell [ref=e281]:
                    - checkbox [ref=e282]
                - row "5 Wireless Earbuds $8.99" [ref=e283]:
                  - cell "5" [ref=e284]
                  - cell "Wireless Earbuds" [ref=e285]
                  - cell "$8.99" [ref=e286]
                  - cell [ref=e287]:
                    - checkbox [ref=e288]
            - list [ref=e289]:
              - listitem [ref=e290]:
                - link "1" [ref=e291] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e292]:
                - link "2" [ref=e293] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e294]:
                - link "3" [ref=e295] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e296]:
                - link "4" [ref=e297] [cursor=pointer]:
                  - /url: "#"
      - generic:
        - generic:
          - complementary
      - complementary [ref=e300]:
        - generic [ref=e301]:
          - generic [ref=e302]:
            - heading "Tabs" [level=2] [ref=e303]
            - generic [ref=e306]:
              - link [ref=e308] [cursor=pointer]:
                - /url: https://wikipedia.org/wiki/
                - img [ref=e309]
              - generic [ref=e310]:
                - textbox [ref=e312]
                - button "Submit" [ref=e314] [cursor=pointer]
          - generic [ref=e316]:
            - heading "Dynamic Button" [level=2] [ref=e317]
            - button "START" [ref=e319] [cursor=pointer]
          - generic [ref=e320]:
            - heading "Alerts & Popups" [level=2] [ref=e321]
            - generic [ref=e322]:
              - button "Simple Alert" [ref=e323] [cursor=pointer]
              - button "Confirmation Alert" [ref=e324] [cursor=pointer]
              - button "Prompt Alert" [ref=e325] [cursor=pointer]
              - paragraph
          - button "New Tab" [ref=e328] [cursor=pointer]
          - button "Popup Windows" [ref=e333] [cursor=pointer]
          - generic [ref=e334]:
            - heading "Mouse Hover" [level=2] [ref=e335]
            - generic [ref=e336]:
              - paragraph [ref=e337]: Move the mouse over the button to open the dropdown menu.
              - button "Point Me" [ref=e339] [cursor=pointer]
          - generic [ref=e340]:
            - heading "Double Click" [level=2] [ref=e341]
            - generic [ref=e342]:
              - text: "Field1:"
              - textbox [ref=e343]: Hello World!
              - text: "Field2:"
              - textbox [ref=e344]
              - button "Copy Text" [ref=e345] [cursor=pointer]
              - paragraph [ref=e346]: Double click on button, the text from Field1 will be copied into Field2.
          - generic [ref=e347]:
            - heading "Drag and Drop" [level=2] [ref=e348]
            - generic:
              - paragraph [ref=e350]: Drag me to my target
              - paragraph [ref=e352]: Drop here
          - generic [ref=e353]:
            - heading "Slider" [level=2] [ref=e354]
            - paragraph [ref=e356]:
              - generic [ref=e357]: "Price range:"
              - textbox "Price range:" [ref=e358]: $75 - $300
          - generic [ref=e363]:
            - heading "SVG Elements" [level=2] [ref=e364]
            - generic [ref=e366]:
              - img [ref=e367]
              - img [ref=e369]
              - img [ref=e371]
          - generic [ref=e373]:
            - heading "Scrolling DropDown" [level=2] [ref=e374]
            - textbox "Select an item" [ref=e376]
          - generic [ref=e377]:
            - heading "Labels And Links" [level=2] [ref=e378]
            - generic [ref=e380]:
              - generic [ref=e381]:
                - heading "Mobile Labels" [level=4] [ref=e382]
                - generic [ref=e383]: Samsung
                - generic [ref=e384]: Real Me
                - generic [ref=e385]: Moto
              - generic [ref=e386]:
                - heading "Laptop Links" [level=4] [ref=e387]
                - link "Apple" [ref=e388] [cursor=pointer]:
                  - /url: https://www.apple.com/
                - link "Lenovo" [ref=e389] [cursor=pointer]:
                  - /url: https://www.lenovo.com/
                - link "Dell" [ref=e390] [cursor=pointer]:
                  - /url: https://www.dell.com/
              - generic [ref=e391]:
                - heading "Broken Links" [level=4] [ref=e392]
                - link "Errorcode 400" [ref=e393] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=400
                - link "Errorcode 401" [ref=e394] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=401
                - link "Errorcode 403" [ref=e395] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=403
                - link "Errorcode 404" [ref=e396] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=404
                - link "Errorcode 408" [ref=e397] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=408
                - link "Errorcode 500" [ref=e398] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=500
                - link "Errorcode 502" [ref=e399] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=502
                - link "Errorcode 503" [ref=e400] [cursor=pointer]:
                  - /url: http://www.deadlinkcity.com/error-page.asp?e=503
          - generic [ref=e401]:
            - heading "Visitors" [level=2] [ref=e402]
            - generic [ref=e404]:
              - generic "A chart." [ref=e408]:
                - img "A chart." [ref=e409]
                - generic "A tabular representation of the data in the chart." [ref=e422]:
                  - table [ref=e423]:
                    - rowgroup [ref=e424]:
                      - row [ref=e425]:
                        - columnheader [ref=e426]
                        - columnheader [ref=e427]
                    - rowgroup [ref=e428]:
                      - row "0 86" [ref=e429]:
                        - cell "0" [ref=e430]
                        - cell "86" [ref=e431]
                      - row "1 64" [ref=e432]:
                        - cell "1" [ref=e433]
                        - cell "64" [ref=e434]
                      - row "2 64" [ref=e435]:
                        - cell "2" [ref=e436]
                        - cell "64" [ref=e437]
                      - row "3 58" [ref=e438]:
                        - cell "3" [ref=e439]
                        - cell "58" [ref=e440]
                      - row "4 82" [ref=e441]:
                        - cell "4" [ref=e442]
                        - cell "82" [ref=e443]
                      - row "5 88" [ref=e444]:
                        - cell "5" [ref=e445]
                        - cell "88" [ref=e446]
                      - row "6 95" [ref=e447]:
                        - cell "6" [ref=e448]
                        - cell "95" [ref=e449]
                      - row "7 100" [ref=e450]:
                        - cell "7" [ref=e451]
                        - cell "100" [ref=e452]
                      - row "8 81" [ref=e453]:
                        - cell "8" [ref=e454]
                        - cell "81" [ref=e455]
                      - row "9 58" [ref=e456]:
                        - cell "9" [ref=e457]
                        - cell "58" [ref=e458]
                      - row "10 53" [ref=e459]:
                        - cell "10" [ref=e460]
                        - cell "53" [ref=e461]
                      - row "11 80" [ref=e462]:
                        - cell "11" [ref=e463]
                        - cell "80" [ref=e464]
                      - row "12 90" [ref=e465]:
                        - cell "12" [ref=e466]
                        - cell "90" [ref=e467]
                      - row "13 89" [ref=e468]:
                        - cell "13" [ref=e469]
                        - cell "89" [ref=e470]
                      - row "14 90" [ref=e471]:
                        - cell "14" [ref=e472]
                        - cell "90" [ref=e473]
                      - row "15 81" [ref=e474]:
                        - cell "15" [ref=e475]
                        - cell "81" [ref=e476]
                      - row "16 69" [ref=e477]:
                        - cell "16" [ref=e478]
                        - cell "69" [ref=e479]
                      - row "17 56" [ref=e480]:
                        - cell "17" [ref=e481]
                        - cell "56" [ref=e482]
                      - row "18 82" [ref=e483]:
                        - cell "18" [ref=e484]
                        - cell "82" [ref=e485]
                      - row "19 98" [ref=e486]:
                        - cell "19" [ref=e487]
                        - cell "98" [ref=e488]
                      - row "20 96" [ref=e489]:
                        - cell "20" [ref=e490]
                        - cell "96" [ref=e491]
                      - row "21 88" [ref=e492]:
                        - cell "21" [ref=e493]
                        - cell "88" [ref=e494]
                      - row "22 82" [ref=e495]:
                        - cell "22" [ref=e496]
                        - cell "82" [ref=e497]
                      - row "23 62" [ref=e498]:
                        - cell "23" [ref=e499]
                        - cell "62" [ref=e500]
                      - row "24 53" [ref=e501]:
                        - cell "24" [ref=e502]
                        - cell "53" [ref=e503]
                      - row "25 83" [ref=e504]:
                        - cell "25" [ref=e505]
                        - cell "83" [ref=e506]
                      - row "26 85" [ref=e507]:
                        - cell "26" [ref=e508]
                        - cell "85" [ref=e509]
                      - row "27 84" [ref=e510]:
                        - cell "27" [ref=e511]
                        - cell "84" [ref=e512]
                      - row "28 99" [ref=e513]:
                        - cell "28" [ref=e514]
                        - cell "99" [ref=e515]
                      - row "29 54" [ref=e516]:
                        - cell "29" [ref=e517]
                        - cell "54" [ref=e518]
              - generic [ref=e519]: 7,564,852
  - contentinfo [ref=e520]:
    - generic [ref=e523]:
      - table [ref=e524]:
        - rowgroup [ref=e525]:
          - row "Form Section 1 This is a paragraph in Section 1. Submit Section 2 This is a paragraph in Section 2. Submit Section 3 This is a paragraph in Section 3. Submit Footer Links Home Hidden Elements & AJAX Download Files ShadowDOM Mobiles Laptops Blog Choose File Youtube" [ref=e526]:
            - cell "Form Section 1 This is a paragraph in Section 1. Submit Section 2 This is a paragraph in Section 2. Submit Section 3 This is a paragraph in Section 3. Submit Footer Links Home Hidden Elements & AJAX Download Files" [ref=e527]:
              - generic [ref=e528]:
                - generic [ref=e529]:
                  - heading "Form" [level=2] [ref=e530]
                  - generic [ref=e532]:
                    - generic [ref=e533]:
                      - heading "Section 1" [level=4] [ref=e534]
                      - paragraph [ref=e535]: This is a paragraph in Section 1.
                      - textbox [ref=e536]
                      - button "Submit" [ref=e537] [cursor=pointer]
                    - generic [ref=e538]:
                      - heading "Section 2" [level=4] [ref=e539]
                      - paragraph [ref=e540]: This is a paragraph in Section 2.
                      - textbox [ref=e541]
                      - button "Submit" [ref=e542] [cursor=pointer]
                    - generic [ref=e543]:
                      - heading "Section 3" [level=4] [ref=e544]
                      - paragraph [ref=e545]: This is a paragraph in Section 3.
                      - textbox [ref=e546]
                      - button "Submit" [ref=e547] [cursor=pointer]
                - generic [ref=e548]:
                  - heading "Footer Links" [level=2] [ref=e549]
                  - list [ref=e551]:
                    - listitem [ref=e552]:
                      - link "Home" [ref=e553] [cursor=pointer]:
                        - /url: http://testautomationpractice.blogspot.com/
                    - listitem [ref=e554]:
                      - link "Hidden Elements & AJAX" [ref=e555] [cursor=pointer]:
                        - /url: https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html
                    - listitem [ref=e556]:
                      - link "Download Files" [ref=e557] [cursor=pointer]:
                        - /url: https://testautomationpractice.blogspot.com/p/download-files_25.html
            - cell "ShadowDOM Mobiles Laptops Blog Choose File Youtube" [ref=e558]:
              - generic [ref=e560]:
                - heading "ShadowDOM" [level=2] [ref=e561]
                - generic [ref=e562]:
                  - generic [ref=e563]:
                    - generic [ref=e564]: Mobiles
                    - generic [ref=e567]: Laptops
                    - link "Blog" [ref=e568] [cursor=pointer]:
                      - /url: https://www.pavantestingtools.com/
                    - textbox [ref=e569]
                    - checkbox [ref=e570]
                    - button "Choose File" [ref=e571]
                  - link "Youtube" [ref=e572] [cursor=pointer]:
                    - /url: https://www.youtube.com/@sdetpavan/videos
      - generic [ref=e575]:
        - text: Theme images by
        - link "merrymoonmary" [ref=e576] [cursor=pointer]:
          - /url: http://www.istockphoto.com/portfolio/merrymoonmary?platform=blogger
        - text: . Powered by
        - link "Blogger" [ref=e577] [cursor=pointer]:
          - /url: https://www.blogger.com
        - text: .
```

# Test source

```ts
  90  |   console.log(result.text);
  91  | 
  92  |   });
  93  | 
  94  |   /* Testing PDF files in Playwright with TypeScript involves several key strategies, 
  95  |   ranging from simple file downloads to complex content validation using external libraries. */
  96  |  
  97  | /* 1. Generating a PDF
  98  | Playwright provides a built-in method, page.pdf(), to capture the current page as a PDF file.
  99  | Note that this is only supported in Chromium-based browsers in headless mode.  */
  100 | 
  101 | // import { test } from '@playwright/test';
  102 | test('generate a pdf from a page', async ({ page }) => {
  103 |   await page.goto('https://example.com');
  104 |   await page.pdf({ path: 'example.pdf', format: 'A4' });
  105 | });
  106 | 
  107 | /* 2. Downloading a PDF for Testing
  108 | To test a PDF generated by a web application, you must first trigger and handle the download event.  */
  109 | test('download pdf file', async ({ page }) => {
  110 |   const [ download ] = await Promise.all([
  111 |     page.waitForEvent('download'),
  112 |     page.getByRole('button', { name: 'Download Invoice' }).click(),
  113 |   ]);
  114 |   const path = await download.path();
  115 |   console.log(`Downloaded PDF to: ${path}`);
  116 | });
  117 | 
  118 | /* 3. Validating PDF Content
  119 | Since Playwright cannot natively "see" inside a PDF,
  120 |  you must use external libraries to extract and verify its content.  */
  121 | /*  Common choices include: 
  122 |     pdf-parse: A popular library for extracting raw text from PDFs.
  123 |     pdfjs-dist: A more robust tool for handling complex PDF structures, metadata, and page counts.
  124 |     pdf2json: Useful for converting PDF content into JSON format for easier field-level assertions. */ 
  125 | 
  126 | // Example using pdf-parse:
  127 | 
  128 | /* import pdf from 'pdf-parse';
  129 | import fs from 'fs';
  130 | 
  131 | test('verify pdf text content', async () => {
  132 |   const dataBuffer = fs.readFileSync('path/to/your.pdf');
  133 |   const data = await pdf(dataBuffer);
  134 |   
  135 |   // Basic assertions
  136 |   expect(data.text).toContain('Invoice #12345');
  137 |   expect(data.numpages).toBe(1);
  138 | }); */
  139 | 
  140 | /* 4. Visual PDF Testing
  141 | For high-fidelity validation where layout and graphics matter, you can use visual regression testing. 
  142 |     Approach: Render the PDF in an iframe or convert it to an image, 
  143 |     then use Playwright's expect(page).toHaveScreenshot() to compare it against a "golden" baseline image.
  144 |     Tools: Use sharp for image processing or pixelmatch for detailed pixel-by-pixel comparisons. */
  145 | 
  146 |     // Single file upload
  147 |   test('Single file upload', async ({ page }) => {
  148 |   await page.goto('https://testautomationpractice.blogspot.com/');
  149 | 
  150 |   await page.locator('#singleFileInput').setInputFiles('uploads/Test1.txt');
  151 |   await page.locator('button:has-text("Upload Single File")').click();
  152 | 
  153 |   const msg = await page.locator('#singleFileStatus').textContent();
  154 |   expect(msg).toContain('Test1.txt');
  155 | 
  156 |   console.log('Single file upload is successful...');
  157 |   await page.waitForTimeout(5000);
  158 | 
  159 | });
  160 | 
  161 | test('Multiple file upload', async ({ page }) => {
  162 |   await page.goto('https://testautomationpractice.blogspot.com/');
  163 | 
  164 |   await page.locator('#multipleFilesInput').setInputFiles(['uploads/Test1.txt', 'uploads/Test2.txt']);
  165 | 
  166 |   await page.locator('button:has-text("Upload Multiple Files")').click();
  167 | 
  168 |   const msg = await page.locator('#multipleFilesStatus').textContent();
  169 |   expect(msg).toContain('Test1.txt');
  170 |   expect(msg).toContain('Test2.txt');
  171 | 
  172 |   console.log(' Multiple files uploaded successfully...');
  173 | 
  174 |   await page.waitForTimeout(5000);
  175 | 
  176 | 
  177 |   // Select one file
  178 |   // await page.getByLabel('Upload file').setInputFiles(path.join(__dirname, 'myfile.pdf'));
  179 | 
  180 |   // Select multiple files
  181 |   /* await page.getByLabel('Upload files').setInputFiles([
  182 |     path.join(__dirname, 'file1.txt'),
  183 |     path.join(__dirname, 'file2.txt'),
  184 |   ]); */
  185 | 
  186 |   // Select a directory
  187 |   // await page.getByLabel('Upload directory').setInputFiles(path.join(__dirname, 'mydir'));
  188 | 
  189 |   // Remove all the selected files
> 190 |   await page.getByLabel('Upload file').setInputFiles([]);
      |   ^ Error: locator.setInputFiles: Test timeout of 30000ms exceeded.
  191 | 
  192 |   // Upload buffer from memory
  193 |   /* await page.getByLabel('Upload file').setInputFiles({
  194 |     name: 'file.txt',
  195 |     mimeType: 'text/plain',
  196 |     buffer: Buffer.from('this is test')
  197 |   }); */
  198 | 
  199 |   // Focus element:
  200 |   // For the dynamic pages that handle focus events,you can focus given element with locator.focus().
  201 |   await page.getByLabel('Password').focus();
  202 | });
  203 | 
```