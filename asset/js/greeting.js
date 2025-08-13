/*
===========================================
JavaScript学習用 社員管理システム
===========================================

このファイルでは以下のJavaScriptの概念を学習します：
1. 変数とデータ型
2. 非同期処理（fetch, async/await）
3. DOM操作
4. イベントハンドリング
5. 配列とオブジェクトの操作
6. 関数の作成と活用
7. エラーハンドリング

段階的に実装していくので、TODO部分を埋めて学習を進めてください。
*/

/*========================================
1. グローバル変数の定義
========================================*/

// TODO: 社員データを格納するための変数を宣言してください
// ヒント: let を使って employeeData という名前で空のオブジェクトを作成
let employeeData = {}

// TODO: 現在表示中の社員リストを格納する変数を宣言してください  
// ヒント: let を使って filteredEmployees という名前で空の配列を作成
let filteredEmployees = []

// TODO: 現在編集中の社員IDを格納する変数を宣言してください
// ヒント: let を使って editingEmployeeId という名前で null を代入
let editingEmployeeId = null

/*========================================
2. データ読み込み関数
========================================*/

// TODO: JSONファイルから社員データを読み込む非同期関数を作成してください
// ヒント: async function loadEmployeeData() {} の形で作成
async function loadEmployeeData() {
    const response = await fetch('./asset/js/employee_list.json');
    const data = await response.json();

    // グローバル変数
    employeeData = data;

    return data;
}

/*========================================
3. 初期化関数
========================================*/

// TODO: アプリケーションの初期化を行う関数を作成してください
/*以下の処理を順番に呼び出してください:
1. populateFilterOptions()
2. displayEmployees()
3. updateStatistics()
4. setupEventListeners()
5. hideLoading()*/

function initializeApp() {
    populateFilterOptions();
    displayEmployees();
    updateStatistics();
    setupEventListeners();
    hideLoading();
}


/*========================================
4. フィルター選択肢の設定
========================================*/

// TODO: 部署と役職フィルターの選択肢を設定する関数を作成してください
// ヒント: employeeData.departments と employeeData.positions を使用
function populateFilterOptions(){
    const departmentSelect = employeeData.departments;
    const positionSelect = employeeData.positions;
    departmentSelect.forEach(department => {
        const option = document.createElement('option');
        option.value = department.name;
        option.textContent = department.name;
        document.getElementById('departmentFilter').appendChild(option);
    });
    positionSelect.forEach(position => {
        const option = document.createElement('option');
        option.value = position.title;
        option.textContent = position.title;
        document.getElementById('positionFilter').appendChild(option);
    });
}

/*========================================
5. 社員一覧表示
========================================*/

// TODO: 社員一覧を表示する関数を作成してください
// パラメータ: employees (デフォルト値: employeeData.employees)
function displayEmployees(employees = employeeData.employees) {
    const employeeGrid = document.getElementById('employeeGrid');
    employeeGrid.innerHTML = '';
    
    employees.forEach(employee => {
        const employeeCard = createEmployeeCard(employee);
        employeeGrid.appendChild(employeeCard);
    });
}

/*========================================
6. 社員カード作成
========================================*/

// TODO: 個別の社員カードを作成する関数を作成してください
// パラメータ: employee
function createEmployeeCard(employee) {
    const card = document.createElement('div');
    card.className = 'employee-card';

    const name = document.createElement('h3');
    name.textContent = `${employee.personalInfo.firstName} ${employee.personalInfo.lastName}`;

    const position = document.createElement('p');
    position.textContent = `役職: ${employee.employment.position}`;

    const department = document.createElement('p');
    department.textContent = `部署: ${employee.employment.department}`;

    const status = document.createElement('p');
    status.textContent = `在職状態: ${employee.status.isActive ? '在職中' : '退職済み'}`;

    const editButton = document.createElement('button');
    editButton.textContent = '編集';
    editButton.addEventListener('click', () => editEmployee(employee.id));

    card.appendChild(name);
    card.appendChild(position);
    card.appendChild(department);
    card.appendChild(status);
    card.appendChild(editButton);

    return card;
}

/*========================================
7. 検索・フィルター機能
========================================*/

// TODO: 検索とフィルタリングを行う関数を作成してください
function filterEmployees() {
    const search = document.getElementById('searchInput').value;
    const department = document.getElementById('departmentFilter').value;
    const position = document.getElementById('positionFilter').value;
    const status = document.getElementById('statusFilter').value;

    filteredEmployees = employeeData.employees.filter(employee => {
        const matchesSearch =
            employee.personalInfo.firstName.toLowerCase().includes(search.toLowerCase()) ||
            employee.personalInfo.lastName.toLowerCase().includes(search.toLowerCase());
        const matchesDepartment =
            department === '' ||
            employee.employment.department === department;
        const matchesPosition =
            position === '' ||
            employee.employment.position === position;
        const matchesStatus =
            status === 'all' ||
            (status === 'active' && employee.status.isActive) ||
            (status === 'inactive' && !employee.status.isActive);
        return matchesSearch && matchesDepartment && matchesPosition && matchesStatus;
    })
    displayEmployees(filteredEmployees);
    updateStatistics();
}


/*========================================
8. 統計情報の更新
========================================*/

// TODO: 統計情報を更新する関数を作成してください
// 計算項目: 総社員数、在職中社員数、平均給与
function updateStatistics() {
    const totalEmployees = employeeData.employees.length;
    const activeEmployees = employeeData.employees.filter(employee => employee.status.isActive).length;
    const averageSalary = employeeData.employees.reduce(
        (sum, employee) => sum + employee.employment.salary.base, 0
    ) / totalEmployees;

    document.getElementById('totalEmployees').textContent = totalEmployees;
    document.getElementById('activeEmployees').textContent = activeEmployees;
    document.getElementById('averageSalary').textContent = averageSalary;
}


/*========================================
9. イベントリスナーの設定
========================================*/

// TODO: 各要素にイベントリスナーを設定する関数を作成してください
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const departmentFilter = document.getElementById('departmentFilter');
    const positionFilter = document.getElementById('positionFilter');
    const statusFilter = document.getElementById('statusFilter');

    const addEmployeeBtn = document.getElementById('addEmployeeBtn');
    const exportBtn = document.getElementById('exportBtn');
    const modalClose = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('cancelBtn');

    const employeeForm = document.getElementById('employeeForm');

    searchInput.addEventListener('input', function (event) {
        const searchTerm = event.target.value;
        filterEmployees();
    });
    departmentFilter.addEventListener('change', filterEmployees);
    positionFilter.addEventListener('change', filterEmployees);
    statusFilter.addEventListener('change', filterEmployees);

    // クリックイベント
    addEmployeeBtn.addEventListener('click', function () {
        showModal('add');
    });
    exportBtn.addEventListener('click', function () {
        exportToCSV();
    });
    modalClose.addEventListener('click', function () {
        hideModal();
    });
    cancelBtn.addEventListener('click', function () {
        hideModal();
    });

    employeeForm.addEventListener('submit', function (event) {
        event.preventDefault();
        handleFormSubmit();
    });
}


/*========================================
10. モーダル表示/非表示
========================================*/

// TODO: 社員追加/編集モーダルを表示する関数を作成してください
function showModal(mode) {
    const modal = document.getElementById('employeeModal');
    const modalTitle = document.getElementById('modalTitle');

    if (mode === 'add') {
        modalTitle.textContent = '新規社員追加';
        editingEmployeeId = null;
    } else if (mode === 'edit') {
        modalTitle.textContent = '社員情報編集';
    }
    modal.classList.add('show');
}

// TODO: モーダルを非表示にする関数を作成してください
function hideModal() {
    const modal = document.getElementById('employeeModal');

    modal.classList.remove('show');

    const form = document.getElementById('employeeForm');
    form.reset();
}


/*========================================
11. フォーム処理
========================================*/

// TODO: フォームに既存の社員データを設定する関数を作成してください
function populateFormData(employee) {
    if (!employee){
        return;
    }

    // フォームの要素を取得
    const form = document.getElementById('employeeForm');
    form.elements['firstName'].value = employee.personalInfo.firstName;
    form.elements['lastName'].value = employee.personalInfo.lastName;
    form.elements['email'].value = employee.personalInfo.email;
    form.elements['phone'].value = employee.personalInfo.phone;
    form.elements['birthDate'].value = employee.personalInfo.birthDate;
    form.elements['gender'].value = employee.personalInfo.gender;
    form.elements['employeeNumber'].value = employee.employment.employeeNumber;
    form.elements['department'].value = employee.employment.department;
    form.elements['position'].value = employee.employment.position;
    form.elements['hireDate'].value = employee.employment.hireDate;
    form.elements['baseSalary'].value = employee.employment.salary.base;
    form.elements['workLocation'].value = employee.employment.workLocation;
}

// TODO: フォームの部署・役職選択肢を設定する関数を作成してください
function populateFormOptions(){
    const department = employeeData.departments;
    const position = employeeData.positions;
    department.forEach(department => {
        const option = document.createElement('option');
        option.value = department.name;
        option.textContent = department.name;
        document.getElementById('department').appendChild(option);
    });
    position.forEach(position => {
        const option = document.createElement('option');
        option.value = position.title;
        option.textContent = position.title;
        document.getElementById('position').appendChild(option);
    });
}

// TODO: フォーム送信を処理する関数を作成してください
function handleFormSubmit() {
    const formData = {
        personalInfo: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            birthDate: document.getElementById('birthDate').value,
            gender: document.getElementById('gender').value
        },
        employment: {
            employeeNumber: document.getElementById('employeeNumber').value,
            department: document.getElementById('department').value,
            position: document.getElementById('position').value,
            hireDate: document.getElementById('hireDate').value,
            salary: {
                base: parseFloat(document.getElementById('baseSalary').value)
            },
            workLocation: document.getElementById('workLocation').value,
            employmentType: 'Full-time' // デフォルト値
        }
    };

    if (editingEmployeeId === null) {
        // 新規社員の追加処理
        const newEmployeeId = generateNewEmployeeId();
        employeeData.employees.push({
            id: newEmployeeId,
            ...formData,
            status: {
                isActive: true // 新規社員は在職中とする
            }
        });
        displayEmployees();
        updateStatistics();
        hideModal();
        alert('新規社員が追加されました。');
    } else {
        // 既存社員の更新処理
        const employeeIndex = employeeData.employees.findIndex(emp => emp.id === editingEmployeeId);
        if (employeeIndex !== -1) {
            employeeData.employees[employeeIndex] = {
                id: editingEmployeeId,
                ...formData,
                status: employeeData.employees[employeeIndex].status // 在職状態は保持
            };
            displayEmployees();
            updateStatistics();
            hideModal();
            alert('社員情報が更新されました。');
        }
    }
}

/*========================================
12. CRUD操作
========================================*/

// TODO: 新規社員を追加する関数を作成してください
function editEmployee(employeeId) {
    const employee = employeeData.employees.find(
        emp => emp.id === employeeId
    );
    if (employee) {
        editingEmployeeId = employeeId;
        // フォームにデータを設定
        populateFormOptions();
        populateFormData(employee);
        showModal('edit');
    } else {
        alert('社員が見つかりません。');
    }
}

// TODO: 既存社員を更新する関数を作成してください


// TODO: 社員を編集する関数を作成してください


// TODO: 社員の在職状態を切り替える関数を作成してください


/* ========================================
 13. ユーティリティ関数
 ========================================*/

// TODO: 新しい社員IDを生成する関数を作成してください
function generateNewEmployeeId() {
    const maxId = employeeData.employees.reduce((max, emp) => {
        const empId = parseInt(emp.id.replace('EMP', ''));
        return Math.max(max, empId);
    }, 0);
    const newId = maxId + 1;
    return `EMP${String(newId).padStart(3, '0')}`;
}

// TODO: ローディング画面を表示する関数を作成してください
function showLoading() {
    const loadingScreen = document.getElementById('loading');
    loadingScreen.style.display = 'block';
    //hiddenクラスを削除
    loadingScreen.classList.remove('hidden');
}

// TODO: ローディング画面を非表示にする関数を作成してください
function hideLoading() {
    const loadingScreen = document.getElementById('loading');
    loadingScreen.style.display = 'none';
    //hiddenクラスを追加
    loadingScreen.classList.add('hidden');
}

// TODO: CSVエクスポート機能を実装してください
function exportToCSV() {
    const csvRows = [];
    const headers = [
        'ID', '姓', '名', 'メール', '電話', '生年月日', '性別',
        '社員番号', '部署', '役職', '入社日', '基本給', '勤務地', '在職状態'
    ];
    csvRows.push(headers.join(','));

    employeeData.employees.forEach(employee => {
        const row = [
            employee.id,
            employee.personalInfo.lastName,
            employee.personalInfo.firstName,
            employee.personalInfo.email,
            employee.personalInfo.phone,
            employee.personalInfo.birthDate,
            employee.personalInfo.gender,
            employee.employment.employeeNumber,
            employee.employment.department,
            employee.employment.position,
            employee.employment.hireDate,
            employee.employment.salary.base,
            employee.employment.workLocation,
            employee.status.isActive ? '在職中' : '退職済み'
        ];
        csvRows.push(row.join(','));
    });
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '社員リスト.csv';
    a.click();
    URL.revokeObjectURL(url);
}

/*========================================
14. アプリケーション開始
========================================*/

// TODO: DOMが読み込まれた後にアプリを開始してください
// ヒント: DOMContentLoaded イベントを使用
document.addEventListener('DOMContentLoaded', () => {
    // ローディング画面を表示
    showLoading();

    // 社員データを読み込み、アプリを初期化
    loadEmployeeData()
        .then(() => {
            initializeApp();
        })
        .catch(error => {
            console.error('社員データの読み込みに失敗しました:', error);
            hideLoading();
        });
})

// ========================================
// 学習チェックポイント
// ========================================

/*
実装完了後、以下の機能が動作することを確認してください：

✅ 1. ページ読み込み時にJSONデータが表示される
✅ 2. 検索ボックスで社員を検索できる
✅ 3. 部署・役職・状態でフィルタリングできる
✅ 4. 新規社員を追加できる
✅ 5. 既存社員の情報を編集できる
✅ 6. 社員の在職状態を切り替えられる
✅ 7. 統計情報が正しく表示される
✅ 8. CSVエクスポートが動作する

理解を深めるために挑戦してみましょう：
- エラーハンドリングを追加する
- バリデーション機能を強化する
- 並び替え機能を追加する
- ローカルストレージでデータを保存する
*/