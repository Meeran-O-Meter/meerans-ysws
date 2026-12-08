PROJECT NUMBER TWO FOR PHANTOM GOGOGOGO
Okay, this was started a while back but I never got to finishing it ✦teheh✦

So, after checking how far I got, I realized something ✦very✦ important: I was a dumbass (and still proudly is!)
I didn't know how forms worked at the time, or at least it escaped my brain, so I lowkey used divs everywhere without proper structuring or plan. Classic me, am I right :lol:

So, I went ahead and restarted the auth forms actually knowing what I'm trying to do this time, and did some changes. Here they are:
# 30 November 2026
## Page 2: Auth Section

*HTML:*
1. I moved the intro and forms into a main tag, so it's easier to hide and more screen-reader accessible? I'm kinda bullpooping you lol, I just saw it was good for screenreaders or smt on google so.
2. I made a new section for the auths, and made 2 forms side by side for the sign up and login
3. Labels and input bars: for the passwords and name inputs; don't worry I didn't forget ids this time :pray:
4. Sign up button, duhhh. I added a form="id" to it since the element will be outside the form tag _design choices, am i right_


*CSS*:-
1. The exterior of the form obv
2. The input bars and labels; along with the submit button
3. Speaking of the submit buttons (sign up/sign in), I added hover and active states
4. Come on man, haven't I done enough?

Next up, I'll go ahead and tackle the JS for the auth. I'm planning to make it localStorage, so the list of ids will be ones on the users device alone. This is, technically a joke website, and I don't want to learn supabase just for this lol, I'll save it for later.


See ya.

Love,
Meeran


# 2 December 2026
## Auth Section: JS functionalities and finishing Auth Section CSS 

I totally broke my streak again, teheh. The thing that matters is that I'm back though!

Lalalala, here's what I got done.
*CSS:*
1. The layout of the form's content. It was totally messed up before. Removed vertical align, because what was I thinking? Ugh, box sizing terrorized me today.
2. Added a :focus to the input bars and removed the blue outline, along with darkening the border when selected. Placeholders change to a darker shade too
3. Input bar again, adjusted the padding for the content, along with adding and styling the placeholders.
4. Adjusted the gap between input divs.
5. Submit buttons! They weren't styled sooo...I also added active and hover states of course.


*JS:*
I fixed the Lock In button so it actually redirects the user. The windows.location.href wasn't working, so I swapped it for .scrollIntoView() with a smooth transition. Hell yeah!

Disclaimer: I just had to hard refresh the page, but I only realized that after changing the code so...let's keep that between us.

![image](https://cdn.hackclub.com/01a235e3-ddf3-7af9-8933-43254f44aa45/paste-1796200453534.png)

See ya in za next one
Love,
Meeran

# 2 December 2026
## JS: Auth Section: Sign Up Form

Alright, I lowkey took baby steps since this is like.. my first Auth logic ever :yay:

1. Prevent the screen from reloading. Reading on forms, apparently submitting a form usually refreshes the webpage and remove any input data, so I went ahead and removed it using event.preventDefault(), testing it out with an alert in the eventlistener function. Cool stuff!

2. Next, I worked on grabbing the data the user entered. I made constants for the name and 2 password inputs, and used .value() to get their contents. I also went ahead and implemented .trim() to get rid of the empty spaces. I used alert again to display the three values, and lo and behold, they worked!

3. Enter the stage, conditonals :) Since any password is currently accepted, I need to make sure the system only accepts "1234". I added if statements with comparisons of the password to the ideal one(1234, duh)
I really didn't realize order matters. Good thing the brain often levels up from time to time(unlike my chances for the phoken)

4. Now for the fun part: saving user data. I'm not using databases just yet, so everything will be in localStorage! I first created an Object to store the userName, and hours (always set at zero, since every user has 0h at the beginning). Then, I just stringified it since objects can't be stored in localStorage. Checking the Application tab on the Inspect Menu showed it works, so YAY


![image](https://cdn.hackclub.com/01a2364e-6581-7f9e-90a2-d5fdeff62510/paste-1796207435067.png)
![image](https://cdn.hackclub.com/01a2364f-1472-7f8c-8bec-2caeed76e567/paste-1796207481434.png)
![image](https://cdn.hackclub.com/01a23655-f672-7790-9963-bdc2742c59d6/paste-1796207931656.png)
![image](https://cdn.hackclub.com/01a23658-8984-786b-860d-fd9c92ffa93d/paste-1796208101343.png)

That's it for this commit, see thee in the next one


Love,
Meeran


# 2 December 2026
## JS: Auth Section: Sign In form

Man, this was so much fun.

1. I made constants to store the values of the sign in input bars, trimming and it and all.
2. It was just like last time, I made sure to prevent the website from reloading automatically.
3. I stored the userData object in another constant so I could parse it easily and access userData.name
4. Using the latter, I went ahead and compared it to the username the user inputted for sign in. If it didn't match, an alert showed up.
5. I did the same for the password. Since it's really just 1234, I didn't bother storing it in the object lol.
6. Finally, once everything is validated and verified, the <main> element is hidden, and the user section's shown. Fun stuff!

I also made small changes, like changing the input bars' type for the password ones. It hides the characters now.

![image](https://cdn.hackclub.com/01a236d6-906c-70dd-99f4-caf330e36708/paste-1796216359383.png)
![image](https://cdn.hackclub.com/01a236d6-f0ea-7bc3-af2b-00ee876c0b06/paste-1796216385138.png)
![image](https://cdn.hackclub.com/01a236d7-32b8-705f-a3c1-0cf15ced63c4/paste-1796216402034.png)
![image](https://cdn.hackclub.com/01a236d7-dbb5-793c-a346-eec134e754ee/paste-1796216445513.png)

Gah, I'm so excited to ship this. See you soon for the home sections.

Love,
Meeran


# 4 December 2026
## Saving Logins

I decided to start this part on the 2nd and complete it on the 3rd, but I was unfortunately attacked viciously by cramps yesterday. Anyways,
1. I made a boolean var where isLoggedIn is saved in localStorage without a set value in the beginning
2. Then I made a function loggedIn() where it checks the state of the boolean var and changes the display style of <main> and the home section based on its value
3. When signing up and loggin in is submitted and sucessful, isLoggedIn is set to true, and the loggedIn() function is called right under it. Finally, a window.location.reload is called so the new value of loggedIn is checked.


And will you look at that? Saving the user's logging status is all done.
![image](https://cdn.hackclub.com/01a2405e-3eda-7e52-bc81-6976c25aa3f4/paste-1796376246175.png)
![image](https://cdn.hackclub.com/01a2405e-70ef-7a27-88fe-6602deb27596/paste-1796376260372.png)
![image](https://cdn.hackclub.com/01a2405e-a5db-7456-935f-67abd60a4a8a/paste-1796376273938.png)


Love,
Meeran

# 4 December 2026
## Changing the alert system

Right now, when there's a user error, an alert is shown on the browser itself during sign up. I figured I might as well add a designated alert element to make it feel more polished. *waves magic wand* Would you look at that? Past me already struggled with making it and on styling in on the 2nd but forgot to journal it. Good job, past Me(eran).

I'm just gonna style it a little more and make sure everything's good in script.js

1. I made sure alertText's contents were all reset when any form submits
2. I changed its styling just a little
3. I added a scrolling into view behavior when an alert is triggered, since the error message wasn't initially into view.
4. I checked if every alert was replaced and nothing went missing, duh!



That's the Auth and Intro section officially done! Next up's the home section/stats section. Just two pages left, gah.

Love,
Meeran


# 4 December 2026
## Home Page

Did anyone say home page? That's right, nobody did. Anyhow, this section's stuff:

*HTML:*
1. Stats Div:
2. Stats for Name, Password and hours earned, each with a label and description
3. A shop button, that links you directly to the page that was just one scroll away
4. The famous, one and only...EARN BUTTONNNNNNN: active, hover, normal states, you name em
5. And its descriptions of course.

*CSS:*
1. The home page title yayaay
2. The stats container: just a simple border and center alignment on itself and its children
3. The stats block themselves: the names, password, hours and their descriptions
4. The earn div, with the button's 3 states and labels.

That's it! Next up will be the JS for showing true stats and starting the hours counter. Let's gooooo
![image](https://cdn.hackclub.com/01a240f0-ca54-7fa1-beb4-65fddaa37cbc/paste-1796385849949.png)

Love,
Meeran


# 5 December 2026
## Shop Section


Sooooo, I kinda forgot I had to make the stats real and got started on the shop lol. I was like halfway in, so what other choice did I have but ✦continue✦?

*HTML:*
1. The shop <section>
2. Section title
3. Shop items grid 
4. Individual Shop Item Div
5. Shop Item Name, Hours, Image, and Buy Button
6. I added a fixed position balance of hours gained on the screen

*CSS:*
1. Styled the section title
2. Styled the grid section, adding a minmax width to each shop item div so it doesn't take too much space on a phone, while being big enough for a desktop
3. The shop item image was centered, with the button and hours set at the bottom. As for the title, just a simple underline and font-size yeah?
4. I styled the balance to always stay on the top right of the screen, and added a lil design. Impromptu addition hehe.
5. I also disabled the 4th shop item, hehe. It's meant to be, after all eh?
6. The buy button, hover, active and normal state: the usual~

Man did CSS take a while. This was my first time working with grid too. 
Worth it though! Learnt a lot. I also added id's to each shop item button, since there's only 6. We'll leave Arrays for another day.

I'll fix up the stats in the next one, pinky promise.

![image](https://cdn.hackclub.com/01a247b6-7010-7bcb-9e01-4fddc1dfadd5/paste-1796499467291.png)
![image](https://cdn.hackclub.com/01a247b6-8bfe-7835-bc2f-9303feba6f11/paste-1796499474658.png)

Love,
Meeran


# 6 December 2026
## Earning hours

Gah, the phantom token is totally working, I wasn't even planning to code. 10/10 move Stelle.
This was much easier to implement than I thought! I first updated the stats:

1. I parsed userData
2. I accessed the hours object inside it and strigified it.
3. I set the textContent for the balance element and the hours stat in the stat box to said userData.hours.
4. The name is not to be forgotten! Since I already created a constant for the parsed userData, I made a stats function and added all the stats code to it. Then, just like the hours elements, I set the element's text content to parsedUserData.name. Fun stuff.
5. I called the stats function 2 times so far, one outside any functions, and one inside the earning button's eventListener.
6. The earning button's eventListener duh. I did 3 things there; increment parsedUserData.hours, renew the data in localStorage using setItem(), stringifying it first, and calling the stats() function.

And the earning logic's all done! I'm suprised it was this easy, but I guess it's just a counter when it boils down eh? Next, I'll add eventListeners to all 6 items and reduce the hours balance after something's purchased. See ya.

![image](https://cdn.hackclub.com/01a24be9-738a-7d56-b3cc-4602fb396ac8/paste-1796569919946.png)

Love,
Meeran


# 6 December 2026
## Earning hours

Soo...I totally got sidetracked.

1. The shop button in the stats container never linked to the shop, so I added an eventListener to it and redirected to the shopSection using its id.
2. The earn button was looking a little bland, so I added an element in the earnDiv that shows +1 every time it's pressed.
3. Well it'd be boring if it just showed and went without a show yeah? I went ahead and added this site's first animation, where the text fades, and has a y-translation of -20px.
4. Then, I had to trigger this animation every time the button was pressed, and I made a function for it for literally no reason, teheh. Whatchu gonna do about it?
5. I learnt something really interesting though. If I want the animation to replay everytime, I can first set the animation to none after the first play, and then use .heightOffset on the text element so the browser reflows, and then notices the change in the animation.
6. This worked out really well, it's very pretty. I then, had a stroke of genius, and changed the "+1" to the existing hours counter. Muehehehe, now praise me.


This is it! I'll do the actual thing I was meant to in the next one, bleh. See ya in za next one.


Love,
Meeran

# 6 December 2026
## Reducing hours when item's bought


Here goes nothing (my sanity).

# 8 December 2026

Gah I'm dying im minute for minute for the phantom token, and I don't. have much time till I have to spin it.

Here's what I got done:

1. I made ids assigned to each "buy" button and used them to calculate each price.
2. Adding an event listener to it, I went ahead and reduced the hours manually inside the function. 
3. I realized it was quite bland, so I decided to reuse the element I made for the earn button, where inside the spent hours function the color was changed to red, and the text switches to the minus sign + price of the item bought. I reused the animation made for the earning one, except that this one faded downwards instead of upwards. I really like how it turned out!
4. Then, I made sure to call stats in the eventListener() of course, since the balance was to be reduced everytime something was bought.
5. Finally, I made sure to trigger the animation every time the button was pressed.
6. I lied, THIS is the final thing: I also went ahead and made an alert pop up if the item trying to be bought is less than what you currently have. I'm planning to polish it a little more in the time ahead.


I forgot to log all this on the 6th, so now we're on the 8th.
Then today, I went ahead and made the last piece of the project:  The countdown till I'm 19. 

*HTML:*
1. A coundown div storing the title-1, the actual countdown element and title-2


*CSS:*
1. I styled the container to be centered, with a flex display and column direction. I finally aligned the items to the center, and went ahead and set the gap to 0.
2. I styled the "ENDS IN" text to be white and a little less big than the countdown, reducing the margin and padding as well.
3. I styled the actual countdown to be yellow and bigger, with no paddings and margin
4. I styled the text below ("Ends when I'm 19") to be grey and smaller, with no--man you know the drill by now


*JS:*
1. This is where the fun happened. I went ahead and made an interval running every second for the counter (obviously)
2. I added an if statement to check if the countdown was less or equal to zero. If that was the case, the textcontent of the countdown was set to a message showing the YSWS was done
3. Then, I had to calculate the time left yeah? The first step was to add the target Data, my birthday in 2030, and then a variable for the current time.
4. Using these 2 variables, i calculated the distance between (the variable time left) and then worked on converting that to days, hours and minutes.
5. Then came the tough part. Gah, I hate working in milliseconds. I went ahead and divided distance by the amount of milliseconds for a day
6. Then, I used modulus and math.floor for the rest, i.e hours, minutes, seconds, days.
7. I took all of the above times, and then strung em together with ":" between each, and set it to be the HTML textContent of the countdown.

And that's Meeran's YSWS all done! I still can't believe it's finished.
See ya, in the next one.
![image](https://cdn.hackclub.com/01a25656-01aa-7346-9ab3-b0c8007d6b95/paste-1796744803905.png)
Love,
Meeran


# 8 December
Dammit, I totally forgot to hide the shop when the user isn't logged in... I had to unship this grrr

I went ahead and made the if statement in the loggedIn() to have an else function, rather than the if (isLoggedIn === "false") that was here, since if the user hasn't submitted a form yet, the loggedIn variable doesn't exist yet.
Then, it was simple work since all I had to do was hide the shop section completely
I finally changed the styling for the intro boxes in the sign in/up sections, and we're done, again. 

It feels wrong to stop this journal.md without the usual, so here goes:

And that's Meeran's YSWS all done! I still can't believe it's finished.
See ya, in the next one.


Love,
Meeran