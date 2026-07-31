function topRatedRestaurant(restaurants) {

  let best = restaurants[0];

 if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid";
}

for (const restaurant of restaurants) {
    if (restaurant.rating > best.rating) {
        best = restaurant;
    }
}

return best.name.toUpperCase();

}

