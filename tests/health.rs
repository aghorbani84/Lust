use laravel::testing::prelude::*;

#[laravel::test]
async fn the_health_endpoint_reports_healthy(app: Application) {
    app.get("/up").await.assert_ok();
}
