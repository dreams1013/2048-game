
```mermaid
graph TB
    %% ========== 用户层 ==========
    subgraph Users["用户层"]
        BA["BA门店用户<br/>企业微信移动端"]
        AC["主管/区域经理<br/>企业微信移动端"]
        BO["Back Office<br/>PC管理后台"]
    end

    %% ========== 安全层 ==========
    subgraph Security["安全层"]
        WAF["网关<br/>HTTPS"]
        Auth["统一认证服务<br/>Token + Redis"]
    end

    %% ========== 业务服务层 ==========
    subgraph Services["业务服务层"]
        subgraph SystemSvc["系统服务 module-system"]
            UserMgmt["用户管理"]
            RoleMgmt["角色权限"]
            DeptMgmt["部门组织"]
        end

        subgraph InfraSvc["基础服务 module-infra"]
            FileSvc["文件服务"]
            JobSvc["定时任务<br/>XXL-Job"]
            NotifySvc["消息通知<br/>站内信"]
        end

        subgraph BPMSvc["审批服务 module-bpm"]
            Flowable["Flowable引擎"]
            ProcessDef["流程定义"]
            TaskMgmt["任务管理"]
        end

        subgraph ELCSvc["ELC业务模块 module-elc"]
            DataReport["数据上报服务<br/>日/周/月录入"]
            DataAudit["数据审批服务"]
            WarningSvc["异常预警服务"]
            ReportSvc["报表服务"]
            MasterData["主数据管理<br/>品牌/城市/门店/竞品"]
            MallMgmt["商场信息管理"]
        end
    end

    %% ========== 数据层 ==========
    subgraph Data["数据层"]
        PG[("MySQL<br/>业务数据")]
        REDIS["Redis缓存<br/>Token/会话"]
    end

    %% ========== 外部依赖 ==========
    subgraph External["外部依赖"]
        WxAPI["企业微信API<br/>HTTPS"]
        SMS["短信服务<br/>SMS服务商"]
    end

    %% ========== 数据流向 ==========

    %% BA 用户登录流程
    BA -->|"企业微信OAuth"| WAF
    WAF --> Auth
    Auth -->|"获取用户信息"| WxAPI
    Auth -->|"缓存Token"| REDIS
    Auth --> UserMgmt

    %% AC 主管登录
    AC -->|"企业微信OAuth"| WAF
    WAF --> Auth

    %% Back Office 登录
    BO -->|"邮箱+密码+验证码<br/>HTTPS"| WAF
    WAF --> Auth
    Auth -->|"发送验证码"| SMS


    %% BA 数据录入流程
    BA -->|"数据录入<br/>HTTPS"| WAF
    WAF --> DataReport
    DataReport -->|"写入"| PG
    DataReport -->|"提交审批"| Flowable
    Flowable --> TaskMgmt

    %% AC 数据审批流程
    AC -->|"审批请求"| WAF
    WAF --> DataAudit
    DataAudit -->|"调用审批"| Flowable
    Flowable -->|"审批结果通知"| NotifySvc
    NotifySvc -->|"推送消息"| WxAPI

    %% 异常预警
    JobSvc -->|"定时扫描"| WarningSvc
    WarningSvc -->|"读取规则"| PG
    WarningSvc -->|"推送预警"| NotifySvc
    NotifySvc -->|"企业微信通知"| WxAPI

    %% 报表服务
    BO -->|"报表查询"| WAF
    WAF --> ReportSvc
    ReportSvc -->|"读取数据"| PG
    ReportSvc -->|"缓存报表"| REDIS

    %% 主数据管理
    BO -->|"主数据维护"| WAF
    WAF --> MasterData
    MasterData --> PG

    %% 商场信息管理
    BO -->|"商场管理"| WAF
    WAF --> MallMgmt
    MallMgmt --> PG

    %% 样式设置
    style Users fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    style Security fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    style Services fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Data fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style External fill:#fce4ec,stroke:#c2185b,stroke-width:2px

    style SystemSvc fill:#bbdefb,stroke:#1976d2
    style InfraSvc fill:#c8e6c9,stroke:#388e3c
    style BPMSvc fill:#ffe0b2,stroke:#f57c00
    style ELCSvc fill:#d1c4e9,stroke:#512da8
```
