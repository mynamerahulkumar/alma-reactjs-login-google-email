# ReactLoginSignupUITemplate

Build React Login & Sign Up UI Template with Bootstrap 5 - Create React authentication system such as login and sign up template using Bootstrap.

[Build React Login & Sign Up UI Template with Bootstrap 5](https://www.positronx.io/build-react-login-sign-up-ui-template-with-bootstrap-4/)

firebase.google.com
1)authentication
get started follow step create new project
Get started authenitcation
Enable -email password
Enable google auth also
1.2)Go to project overview setting select
web
register app only 
npm install firebase
just replace firebase config since we have to firestore also
2)Firestore to store users
https://firebase.google.com/products/firestore
select same project as firebase
Cloud Firestore
Get started
Common reasons Google Sign-In fails:


Google Sign-In not enabled in Firebase - Go to Firebase Console → Your Project → Authentication → Sign-in method → Enable Google

Authorized domains not configured - In Firebase Console → Authentication → Settings → Authorized domains, make sure localhost is listed

You need to update your Firestore rules in the Firebase Console:

Go to Firebase Console
Select your project → Firestore Database → Rules tab
Replace the rules with:
