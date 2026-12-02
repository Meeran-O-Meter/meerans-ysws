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
