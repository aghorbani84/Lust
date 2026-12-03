use laravel::testing::prelude::*;

#[laravel::test]
async fn responses_carry_the_framework_security_headers(app: Application) {
    app.get("/")
        .await
        .assert_header("x-frame-options", "SAMEORIGIN")
        .assert_header("x-content-type-options", "nosniff");
}

#[laravel::test]
async fn unknown_routes_are_rejected_with_a_not_found(app: Application) {
    app.get("/not-a-real-route").await.assert_not_found();
}
