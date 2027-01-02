# Notes

## 1. forkJoin vs combineLatest

استخدمت forkJoin لأنه بيستنى كل الطلبات تخلص وبيبعت النتيجة مرة واحدة، وده اللي محتاجه في صفحة بتجيب كل حاجة مرة واحدة. لو كنت استخدمت combineLatest كان هيبعت كل ما أي طلب يتغير، فكنت هستلم أربع مرات بدل مرة.

## 2. Signals vs RxJS

استخدمت signals للـ state (overview, stats, alerts, loading, errors) لأن Angular بيعرف لوحده إن القيمة اتغيرت ويعيد الرسم، من غير ما أعمل subscribe في الـ component. أما الطلبات نفسها فسيبتها RxJS لأن HttpClient بيرجع Observable، فبستخدم forkJoin و catchError عليها.

## 3. OnPush

OnPush بيخلي Angular ميعملش فحص للـ component غير لما حاجة تخصه تتغير، بدل ما يفحصه مع كل حركة في الصفحة، فبيقلل الشغل. والصفحات لسه بتتحدث لأن الـ template بيقرأ من signals، وAngular بيعرف لوحده إن الـ signal اتغير فيعيد الرسم.
