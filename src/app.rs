use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, OgType, Robots, TwitterCard};
use laravel::http::middleware::Throttle;
use laravel::{Application, inertia, model};

use crate::http::middleware::HandleInertiaRequests;
use crate::models::User;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware
                .web(|web| {
                    web.append(inertia::middleware(HandleInertiaRequests));
                })
                .api(|api| {
                    api.append(Throttle::per_minute(60));
                });
        })
        .with_head(|head, config| {
            head.defaults(
                Head::new()
                    .description("Performance. Elegance. Engineering.")
                    .og_type(OgType::Website)
                    .og_site_name(&config.app.name)
                    .twitter_card(TwitterCard::SummaryLargeImage),
            );

            head.errors(Head::new().robots([Robots::NoIndex, Robots::Follow]));
        })
}

pub fn create() -> Application {
    configure().create()
}
