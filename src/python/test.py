import sys
import json

def main():
    # 获取参数
    # sys.argv是一个列表，包含了运行Python脚本时命令行输入的所有参数  
    # sys.argv[0]是脚本本身的文件名  
    # sys.argv[1:]表示从第1个参数开始到最后，也就是去掉脚本名后的所有参数  
    args = sys.argv[1:]
    
    # 返回结果
    result = {
        "message": "Python 收到的参数",
        "args": args
    }
    
    # 打印 JSON 结果
    print(json.dumps(result))

if __name__ == "__main__":
    main()