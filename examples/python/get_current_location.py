"""GET /location returns your last known fix. With --fresh, a fix at least
a minute old means waiting up to 20 seconds for your phone. Check coordinate.at."""

import sys

from anywhere import AnywhereError, call, place_name

if sys.argv[1:] not in ([], ["--fresh"]):
    sys.exit("usage: python3 get_current_location.py [--fresh]")
query = {"fresh": "true"} if len(sys.argv) > 1 else {}
try:
    location = call("GET", "/location", query)
except AnywhereError as error:
    if error.code != "location_not_shared":
        raise
    print("The person's phone has not shared a location yet.")
else:
    if location["state"] == "at_place":
        print(f"At {place_name(location['place'])} since {location['since']}")
    elif location["state"] == "moving" and location["trip"]:
        trip = location["trip"]
        print(f"{trip['mode'] or 'Moving'} toward {place_name(trip['destination'])}, arriving around {trip['eta'] or 'an unknown time'}")
    else:
        print(f"Near {place_name(location['area'])}")
    if location["coordinate"]:
        fix = location["coordinate"]
        print(f"Last fix {fix['lat']:.5f},{fix['lng']:.5f} within {fix['accuracy_m']:.0f} m at {fix['at']}")
