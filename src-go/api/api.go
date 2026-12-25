package api

import (
	"os"
	"time"

	"github.com/metacubex/mihomo/hub/executor"
	"github.com/assassin321/clashbox/pkg/cache"
	sys "github.com/assassin321/clashbox/pkg/sys/proxy"
	"github.com/assassin321/clashbox/pkg/utils"
)

var Version string

var ControllerPort int

// Exit 退出px
func Exit() {
	sys.DisableProxy()
	cache.Close()
	executor.Shutdown()
	utils.UnlockSingleton()
	// 给异步日志刷盘留出缓冲时间
	time.Sleep(200 * time.Millisecond)
	os.Exit(0)
}
