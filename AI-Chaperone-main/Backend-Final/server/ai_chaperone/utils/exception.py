class MsgException(BaseException):
    def __init__(self, title: str ,  message: str, httpStatus: int):
        super().__init__(message)
        self.title = title
        self.message = message
        self.httpStatus = httpStatus