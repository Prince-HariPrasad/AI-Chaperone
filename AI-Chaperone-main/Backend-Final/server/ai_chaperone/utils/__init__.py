def extract_details_from_id(id: str) -> tuple[int]:
    """
    Extracts organization ID and user ID from a given string identifier.

    Args:
        id (str): The string identifier in the format "orgID_userID".

    Returns:
        tuple[int]: A tuple containing:
            - org_id (int or None): The organization ID, or `None` if not present.
            - user_id (int): The user ID.
    """
    try:
        org_id, user_id = map(int, id.split("_"))
    except Exception as e:
        org_id, user_id = id.split("_")
        org_id = None
        user_id = int(user_id)
    return org_id, user_id