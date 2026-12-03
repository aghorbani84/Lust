use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders(app: Application) {
    app.get("/").await.assert_ok();
}

#[laravel::test]
async fn the_welcome_page_renders_the_welcome_component(app: Application) {
    app.get("/")
        .await
        .assert_inertia()
        .component("Welcome")
        .equals("name", "Lust");
}
