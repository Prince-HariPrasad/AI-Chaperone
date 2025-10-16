import pandas as pd
import numpy as np
import scipy as sc

from .base import initialize_data, categorize_by_date, categorize_by_hour

def smooth_heart_rate_data(hrs: np.ndarray, arr_data: np.ndarray) -> tuple:
    x_y_spline = sc.interpolate.make_interp_spline(hrs, arr_data)
    X_ = np.linspace(hrs.min(), hrs.max(), 500)
    Y_ = x_y_spline(X_)
    return X_, Y_

def process_heart_data(data: dict) -> dict:
    columns = ["timestamp", "heart_rate"]
    hr_df = initialize_data(data, columns)
    data_by_days = categorize_by_date(hr_df)
    chart_data = {}
    hr_data_summary = {}
    for key in data_by_days:
        hr_data_summary[key] = {}
        hrs, hr_wise_data = categorize_by_hour(data_by_days[key])
        summary_df = None
        for hour in hrs:
            if summary_df is not None:
                summary_df = hr_wise_data[hour].describe()
            else:
                summary_df = pd.concat([summary_df, hr_wise_data[hour].describe()])
        summary_df.columns = hrs
        hr_data_summary[key]["hours"] = hrs
        hr_data_summary[key]["mean"] = summary_df.loc["mean"].values
    chart_data["line_chart"] = hr_data_summary
    return chart_data


