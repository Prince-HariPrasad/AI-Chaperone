import pandas as pd

def initialize_data(data: dict[str, object], columns: list[str] | None = None) -> pd.DataFrame:
    df = pd.DataFrame(data)
    print("Dataframe formed!!")
    if(columns):
        df.columns = columns
    df["timestamp"] = pd.to_datetime(df["timestamp"], format="%Y-%m-%dT%H:%M:%S%z")
    return df

def categorize_by_date(df: pd.DataFrame) -> tuple:
    days = df["timestamp"].dt.strftime("%Y-%m-%d").unique()
    data_by_days = {}
    for day in days:
        rows = df.loc[df["timestamp"].dt.strftime("%Y-%m-%d") == day]
        data_by_days[day] = rows
    return days, data_by_days

def categorize_by_hour(df: pd.DataFrame) -> tuple:
    hrs = df["timestamp"].dt.strftime("%H").unique()
    hr_wise_data = {}
    for hr in hrs:
        rows = df[df["timestamp"].dt.strftime("%H") == hr]
        hr_wise_data[hrs] = rows
    return hrs, hr_wise_data
