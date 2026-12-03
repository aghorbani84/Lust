use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    head::merge(Head::new().title("Welcome"));

    inertia::render("Welcome", props! { laravelVersion => laravel::VERSION })
}
