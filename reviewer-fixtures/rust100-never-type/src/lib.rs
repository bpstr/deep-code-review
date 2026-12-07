pub fn extract<T>(value: Result<T, !>) -> T {
    let Ok(value) = value;
    value
}
