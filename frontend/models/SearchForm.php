<?php

namespace app\models;

use yii\base\Model;

class SearchForm extends Model
{
    public $idnumber;

    public function rules()
    {
        return [
            ['idnumber', 'required', 'message' => 'El ID Number es requerido'],
            ['idnumber', 'string', 'max' => 100],
            ['idnumber', 'trim'],
        ];
    }

    public function attributeLabels()
    {
        return [
            'idnumber' => 'ID Number',
        ];
    }
}